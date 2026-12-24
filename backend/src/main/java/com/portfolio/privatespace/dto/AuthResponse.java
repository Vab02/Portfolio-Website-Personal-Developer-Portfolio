package com.portfolio.privatespace.dto;

import java.time.Instant;

public record AuthResponse(
    boolean authenticated,
    boolean initialized,
    String username,
    long sessionTimeoutSeconds,
    Instant expiresAt
) {}
