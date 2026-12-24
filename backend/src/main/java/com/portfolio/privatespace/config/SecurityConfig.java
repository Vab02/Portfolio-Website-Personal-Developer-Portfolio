package com.portfolio.privatespace.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.privatespace.dto.ApiErrorResponse;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.repository.AdminUserRepository;
import com.portfolio.privatespace.security.SecurityHeadersFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfFilter;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.Map;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    public static final String SESSION_AUTH_TIME_ATTR = "PRIVATE_SPACE_AUTH_TIME";

    private final AppProperties properties;
    private final SecurityHeadersFilter securityHeadersFilter;
    private final AdminUserRepository adminUserRepository;
    private final ObjectMapper objectMapper;

    public SecurityConfig(
        AppProperties properties,
        SecurityHeadersFilter securityHeadersFilter,
        AdminUserRepository adminUserRepository,
        ObjectMapper objectMapper
    ) {
        this.properties = properties;
        this.securityHeadersFilter = securityHeadersFilter;
        this.adminUserRepository = adminUserRepository;
        this.objectMapper = objectMapper;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        // BCrypt cost 12 — strong, production-grade adaptive hashing
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityContextRepository securityContextRepository() {
        return new HttpSessionSecurityContextRepository();
    }

    @Bean
    public CookieCsrfTokenRepository csrfTokenRepository() {
        CookieCsrfTokenRepository repo = CookieCsrfTokenRepository.withHttpOnlyFalse();
        repo.setCookieName("XSRF-TOKEN");
        repo.setHeaderName("X-XSRF-TOKEN");
        repo.setCookieCustomizer(cookie -> cookie
            .path("/")
            .secure(properties.getCookie().isSecure())
            .sameSite(properties.getCookie().getSameSite())
        );
        return repo;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        CsrfTokenRequestAttributeHandler requestHandler = new CsrfTokenRequestAttributeHandler();
        requestHandler.setCsrfRequestAttributeName(null);

        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf
                .csrfTokenRepository(csrfTokenRepository())
                .csrfTokenRequestHandler(requestHandler)
            )
            .securityContext(sc -> sc.securityContextRepository(securityContextRepository()))
            .sessionManagement(sm -> sm
                .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                .sessionFixation(sf -> sf.changeSessionId())
            )
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/api/private/auth/csrf",
                    "/api/private/auth/status",
                    "/api/private/auth/login",
                    "/api/private/auth/logout"
                ).permitAll()
                .requestMatchers("/api/private/**").authenticated()
                .anyRequest().denyAll()
            )
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint((req, res, authEx) -> writeJsonError(res, 401, "Authentication required."))
                .accessDeniedHandler((req, res, deniedEx) -> writeJsonError(res, 403, "Access denied or invalid security token."))
            )
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())
            .logout(logout -> logout.disable())
            .addFilterBefore(securityHeadersFilter, CsrfFilter.class)
            .addFilterAfter(new CsrfCookieFilter(), CsrfFilter.class)
            .addFilterAfter(new PasswordChangedSessionFilter(adminUserRepository, objectMapper), CsrfCookieFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(properties.getCors().getAllowedOrigins());
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Content-Type", "X-XSRF-TOKEN", "X-Requested-With"));
        config.setExposedHeaders(List.of("Retry-After", "X-XSRF-TOKEN"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/private/**", config);
        return source;
    }

    private void writeJsonError(HttpServletResponse response, int status, String message) throws IOException {
        response.setStatus(status);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        objectMapper.writeValue(
            response.getOutputStream(),
            new ApiErrorResponse(status, message, Map.of(), Instant.now())
        );
    }

    /** Ensures the CSRF cookie is eagerly materialized on GET requests for the SPA. */
    private static class CsrfCookieFilter extends OncePerRequestFilter {
        @Override
        protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
        ) throws ServletException, IOException {
            CsrfToken csrfToken = (CsrfToken) request.getAttribute(CsrfToken.class.getName());
            if (csrfToken != null) {
                csrfToken.getToken();
            }
            filterChain.doFilter(request, response);
        }
    }

    /** Invalidates stale sessions immediately if the admin password was changed after login. */
    private static class PasswordChangedSessionFilter extends OncePerRequestFilter {
        private final AdminUserRepository adminUserRepository;
        private final ObjectMapper objectMapper;

        PasswordChangedSessionFilter(AdminUserRepository adminUserRepository, ObjectMapper objectMapper) {
            this.adminUserRepository = adminUserRepository;
            this.objectMapper = objectMapper;
        }

        @Override
        protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
        ) throws ServletException, IOException {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            HttpSession session = request.getSession(false);

            if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal()) && session != null) {
                Object authTimeObj = session.getAttribute(SESSION_AUTH_TIME_ATTR);
                if (authTimeObj instanceof Instant authTime) {
                    AdminUser user = adminUserRepository.findByUsername(auth.getName()).orElse(null);
                    if (user == null || user.getPasswordChangedAt().isAfter(authTime)) {
                        session.invalidate();
                        SecurityContextHolder.clearContext();
                        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                        objectMapper.writeValue(
                            response.getOutputStream(),
                            new ApiErrorResponse(401, "Session expired. Please log in again.", Map.of(), Instant.now())
                        );
                        return;
                    }
                }
            }

            filterChain.doFilter(request, response);
        }
    }
}
