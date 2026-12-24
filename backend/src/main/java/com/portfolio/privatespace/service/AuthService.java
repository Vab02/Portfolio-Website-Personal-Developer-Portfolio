package com.portfolio.privatespace.service;

import com.portfolio.privatespace.config.AppProperties;
import com.portfolio.privatespace.config.SecurityConfig;
import com.portfolio.privatespace.dto.AuthResponse;
import com.portfolio.privatespace.dto.ChangePasswordRequest;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.exception.BadRequestException;
import com.portfolio.privatespace.repository.AdminUserRepository;
import com.portfolio.privatespace.security.CurrentUserService;
import com.portfolio.privatespace.security.LoginRateLimiter;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final LoginRateLimiter rateLimiter;
    private final CurrentUserService currentUserService;
    private final AppProperties properties;

    public AuthService(
        AuthenticationManager authenticationManager,
        SecurityContextRepository securityContextRepository,
        AdminUserRepository adminUserRepository,
        PasswordEncoder passwordEncoder,
        LoginRateLimiter rateLimiter,
        CurrentUserService currentUserService,
        AppProperties properties
    ) {
        this.authenticationManager = authenticationManager;
        this.securityContextRepository = securityContextRepository;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.rateLimiter = rateLimiter;
        this.currentUserService = currentUserService;
        this.properties = properties;
    }

    public AuthResponse getStatus() {
        boolean initialized = adminUserRepository.count() > 0;
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        boolean authenticated = auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal());
        return new AuthResponse(
            authenticated,
            initialized,
            authenticated ? auth.getName() : null,
            properties.getSessionTimeoutSeconds(),
            authenticated ? Instant.now().plusSeconds(properties.getSessionTimeoutSeconds()) : null
        );
    }

    public AuthResponse login(String password, HttpServletRequest request, HttpServletResponse response) {
        String clientIp = request.getRemoteAddr();
        rateLimiter.checkAllowed(clientIp);

        AdminUser admin = adminUserRepository.findByUsername(properties.getAdmin().getUsername())
            .orElse(null);
        if (admin == null) {
            rateLimiter.recordFailure(clientIp);
            throw new BadCredentialsException("Invalid password.");
        }

        try {
            Authentication authentication = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(admin.getUsername(), password)
            );

            rateLimiter.reset(clientIp);

            // Prevent session fixation by invalidating any pre-existing session
            HttpSession existing = request.getSession(false);
            if (existing != null) {
                existing.invalidate();
            }

            SecurityContext context = SecurityContextHolder.createEmptyContext();
            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);

            HttpSession session = request.getSession(true);
            session.setMaxInactiveInterval((int) properties.getSessionTimeoutSeconds());
            session.setAttribute(SecurityConfig.SESSION_AUTH_TIME_ATTR, Instant.now());

            securityContextRepository.saveContext(context, request, response);

            return new AuthResponse(
                true,
                true,
                admin.getUsername(),
                properties.getSessionTimeoutSeconds(),
                Instant.now().plusSeconds(properties.getSessionTimeoutSeconds())
            );
        } catch (AuthenticationException ex) {
            rateLimiter.recordFailure(clientIp);
            throw new BadCredentialsException("Invalid password.");
        }
    }

    public void logout(HttpServletRequest request, HttpServletResponse response) {
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        SecurityContextHolder.clearContext();

        Cookie expired = new Cookie("PRIVATE_SPACE_SESSION", "");
        expired.setPath("/");
        expired.setMaxAge(0);
        expired.setHttpOnly(true);
        expired.setSecure(properties.getCookie().isSecure());
        expired.setAttribute("SameSite", properties.getCookie().getSameSite());
        response.addCookie(expired);
    }

    public AuthResponse me() {
        AdminUser admin = currentUserService.requireCurrentUser();
        return new AuthResponse(
            true,
            true,
            admin.getUsername(),
            properties.getSessionTimeoutSeconds(),
            Instant.now().plusSeconds(properties.getSessionTimeoutSeconds())
        );
    }

    @Transactional
    public void changePassword(ChangePasswordRequest req, HttpServletRequest request) {
        AdminUser admin = currentUserService.requireCurrentUser();

        if (!passwordEncoder.matches(req.currentPassword(), admin.getPasswordHash())) {
            throw new BadRequestException("Current password is incorrect.");
        }
        if (passwordEncoder.matches(req.newPassword(), admin.getPasswordHash())) {
            throw new BadRequestException("New password must be different from your current password.");
        }

        Instant now = Instant.now();
        admin.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        admin.setPasswordChangedAt(now);
        adminUserRepository.save(admin);

        // Rotate current session ID and stamp fresh auth time; all other older sessions become invalid
        request.changeSessionId();
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.setAttribute(SecurityConfig.SESSION_AUTH_TIME_ATTR, now);
        }
    }
}
