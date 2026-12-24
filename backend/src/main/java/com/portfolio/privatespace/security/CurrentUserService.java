package com.portfolio.privatespace.security;

import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.repository.AdminUserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class CurrentUserService {

    private final AdminUserRepository adminUserRepository;

    public CurrentUserService(AdminUserRepository adminUserRepository) {
        this.adminUserRepository = adminUserRepository;
    }

    public AdminUser requireCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            throw new AccessDeniedException("Authentication required.");
        }
        return adminUserRepository.findByUsername(auth.getName())
            .orElseThrow(() -> new AccessDeniedException("Authentication required."));
    }
}
