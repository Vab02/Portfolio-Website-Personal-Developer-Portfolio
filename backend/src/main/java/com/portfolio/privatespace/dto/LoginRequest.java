package com.portfolio.privatespace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
    @NotBlank(message = "Password is required.")
    @Size(max = 200, message = "Password is too long.")
    String password
) {}
