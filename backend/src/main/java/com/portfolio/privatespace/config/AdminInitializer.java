package com.portfolio.privatespace.config;

import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.repository.AdminUserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;

/**
 * Creates the single admin account securely from an environment variable
 * when the database has no admin user yet. Never uses a hardcoded default password.
 */
@Component
public class AdminInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppProperties properties;

    public AdminInitializer(
        AdminUserRepository adminUserRepository,
        PasswordEncoder passwordEncoder,
        AppProperties properties
    ) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.properties = properties;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (adminUserRepository.count() > 0) {
            return;
        }

        String initialPassword = properties.getAdmin().getInitialPassword();
        String username = properties.getAdmin().getUsername();

        if (initialPassword == null || initialPassword.isBlank()) {
            log.warn(
                "No admin user found. Set PRIVATE_SPACE_INITIAL_PASSWORD (min 10 chars) and restart once to initialize your Private Space account."
            );
            return;
        }

        if (initialPassword.length() < 10) {
            log.error("PRIVATE_SPACE_INITIAL_PASSWORD must be at least 10 characters. Admin account was NOT created.");
            return;
        }

        AdminUser admin = new AdminUser();
        admin.setUsername(username);
        admin.setPasswordHash(passwordEncoder.encode(initialPassword));
        admin.setPasswordChangedAt(Instant.now());
        adminUserRepository.save(admin);
        log.info("Initialized Private Space owner account '{}' with BCrypt hash. You may now remove PRIVATE_SPACE_INITIAL_PASSWORD from the environment.", username);
    }
}
