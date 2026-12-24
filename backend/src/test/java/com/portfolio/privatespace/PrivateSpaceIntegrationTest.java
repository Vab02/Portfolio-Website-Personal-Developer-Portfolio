package com.portfolio.privatespace;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.privatespace.security.LoginRateLimiter;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PrivateSpaceIntegrationTest {

    private static final String INITIAL_PASSWORD = "StrongTestPassword!123";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private LoginRateLimiter rateLimiter;

    @BeforeEach
    void resetLimiter() {
        rateLimiter.reset("127.0.0.1");
    }

    @Test
    void unauthenticatedRequestsAreRejected() throws Exception {
        mockMvc.perform(get("/api/private/auth/me"))
            .andExpect(status().isUnauthorized())
            .andExpect(header().string("X-Robots-Tag", containsString("noindex")))
            .andExpect(header().string("X-Content-Type-Options", "nosniff"));

        mockMvc.perform(get("/api/private/journal"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/private/notes"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/private/goals"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/private/memories"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/private/memories/image/00000000-0000-0000-0000-000000000000.png"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/private/thoughts"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/private/dashboard/summary"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void csrfProtectionBlocksPostWithoutToken() throws Exception {
        mockMvc.perform(post("/api/private/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"" + INITIAL_PASSWORD + "\"}"))
            .andExpect(status().isForbidden());
    }

    @Test
    void badPasswordAndRateLimitingWork() throws Exception {
        for (int i = 0; i < 5; i++) {
            mockMvc.perform(post("/api/private/auth/login").with(csrf())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{\"password\":\"WrongPass!\" }"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid password."));
        }

        // 6th attempt within window must return 429 Too Many Requests with Retry-After
        mockMvc.perform(post("/api/private/auth/login").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"" + INITIAL_PASSWORD + "\"}"))
            .andExpect(status().isTooManyRequests())
            .andExpect(header().exists("Retry-After"));
    }

    @Test
    void fullCrudImageUploadChangePasswordAndLogoutFlow() throws Exception {
        // 1. Login succeeds and sets session
        MvcResult loginResult = mockMvc.perform(post("/api/private/auth/login").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"" + INITIAL_PASSWORD + "\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.authenticated").value(true))
            .andExpect(jsonPath("$.passwordHash").doesNotExist())
            .andReturn();

        MockHttpSession session = (MockHttpSession) loginResult.getRequest().getSession(false);
        assertNotNull(session);

        // Also keep a second session to verify password change invalidates stale sessions
        MvcResult secondLogin = mockMvc.perform(post("/api/private/auth/login").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"" + INITIAL_PASSWORD + "\"}"))
            .andExpect(status().isOk())
            .andReturn();
        MockHttpSession secondSession = (MockHttpSession) secondLogin.getRequest().getSession(false);
        assertNotNull(secondSession);

        // 2. Auth /me succeeds
        mockMvc.perform(get("/api/private/auth/me").session(session))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.username").value("testowner"));

        // 3. Journal CRUD + search
        MvcResult journalCreate = mockMvc.perform(post("/api/private/journal").session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Quiet Evening","content":"Learned Spring Security CSRF deeply.","entryDate":"2026-12-25","mood":"Focused","isDraft":false}
                    """))
            .andExpect(status().isCreated())
            .andReturn();
        long journalId = objectMapper.readTree(journalCreate.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/private/journal?q=Spring").session(session))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)));

        mockMvc.perform(put("/api/private/journal/" + journalId).session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Quiet Evening Updated","content":"Mastered Spring Security.","entryDate":"2026-12-25","mood":"Grateful","isDraft":false}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("Quiet Evening Updated"));

        // 4. Notes CRUD + pin + search
        MvcResult noteCreate = mockMvc.perform(post("/api/private/notes").session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Architecture Ideas","content":"Event-driven backend notes","category":"Tech","tags":"java,spring","pinned":true}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.pinned").value(true))
            .andReturn();
        long noteId = objectMapper.readTree(noteCreate.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/private/notes?category=Tech&q=java").session(session))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)));

        // 5. Goals CRUD
        MvcResult goalCreate = mockMvc.perform(post("/api/private/goals").session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Solve 250 LeetCode Problems","description":"Focus on DP and Graphs","horizon":"SHORT","status":"PENDING","progress":45,"targetDate":"2027-06-01"}
                    """))
            .andExpect(status().isCreated())
            .andReturn();
        long goalId = objectMapper.readTree(goalCreate.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(put("/api/private/goals/" + goalId).session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Solve 250 LeetCode Problems","description":"Done!","horizon":"SHORT","status":"COMPLETED","progress":100,"targetDate":"2027-06-01"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("COMPLETED"));

        // 6. Memories CRUD + image upload validation + authorized image serving
        MvcResult memoryCreate = mockMvc.perform(post("/api/private/memories").session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Graduation Day","description":"A proud milestone.","memoryDate":"2023-06-15"}
                    """))
            .andExpect(status().isCreated())
            .andReturn();
        long memoryId = objectMapper.readTree(memoryCreate.getResponse().getContentAsString()).get("id").asLong();

        // Reject spoofed non-image bytes
        MockMultipartFile fakeImage = new MockMultipartFile(
            "file", "bad.png", "image/png", "not-a-real-png".getBytes()
        );
        mockMvc.perform(multipart("/api/private/memories/" + memoryId + "/image")
                .file(fakeImage).session(session).with(csrf()))
            .andExpect(status().isBadRequest());

        // Accept valid 1x1 PNG bytes
        byte[] validPng = new byte[] {
            (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
            0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
            0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
            0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, (byte) 0xC4, (byte) 0x89
        };
        MockMultipartFile realPng = new MockMultipartFile("file", "photo.png", "image/png", validPng);
        MvcResult uploadRes = mockMvc.perform(multipart("/api/private/memories/" + memoryId + "/image")
                .file(realPng).session(session).with(csrf()))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.imageUrl", startsWith("/api/private/memories/image/")))
            .andReturn();

        JsonNode uploadedJson = objectMapper.readTree(uploadRes.getResponse().getContentAsString());
        String imageUrl = uploadedJson.get("imageUrl").asText();

        // Unauthenticated image access must fail
        mockMvc.perform(get(imageUrl)).andExpect(status().isUnauthorized());

        // Authenticated image access succeeds
        mockMvc.perform(get(imageUrl).session(session))
            .andExpect(status().isOk())
            .andExpect(content().contentType("image/png"));

        // 7. Thoughts CRUD
        MvcResult thoughtCreate = mockMvc.perform(post("/api/private/thoughts").session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"title":"Late night draft","content":"Long-form reflections...","isDraft":true}
                    """))
            .andExpect(status().isCreated())
            .andReturn();
        long thoughtId = objectMapper.readTree(thoughtCreate.getResponse().getContentAsString()).get("id").asLong();

        // 8. Dashboard summary counts
        mockMvc.perform(get("/api/private/dashboard/summary").session(session))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalJournalEntries").value(1))
            .andExpect(jsonPath("$.totalNotes").value(1))
            .andExpect(jsonPath("$.completedGoals").value(1))
            .andExpect(jsonPath("$.totalMemories").value(1))
            .andExpect(jsonPath("$.totalThoughts").value(1));

        // 9. Delete CRUD cleanup
        mockMvc.perform(delete("/api/private/journal/" + journalId).session(session).with(csrf()))
            .andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/private/notes/" + noteId).session(session).with(csrf()))
            .andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/private/goals/" + goalId).session(session).with(csrf()))
            .andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/private/memories/" + memoryId).session(session).with(csrf()))
            .andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/private/thoughts/" + thoughtId).session(session).with(csrf()))
            .andExpect(status().isNoContent());

        // 10. Password change invalidates second older session while keeping active rotated session valid
        Thread.sleep(15); // ensure passwordChangedAt is strictly after secondSession authTime
        String newPassword = "BrandNewStrongPassword!456";
        mockMvc.perform(post("/api/private/auth/change-password").session(session).with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"currentPassword\":\"" + INITIAL_PASSWORD + "\",\"newPassword\":\"" + newPassword + "\"}"))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/private/auth/me").session(secondSession))
            .andExpect(status().isUnauthorized());

        // 11. Logout invalidates active session
        mockMvc.perform(post("/api/private/auth/logout").session(session).with(csrf()))
            .andExpect(status().isOk());

        assertTrue(session.isInvalid());
    }
}
