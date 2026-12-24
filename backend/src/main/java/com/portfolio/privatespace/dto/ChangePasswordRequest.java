package com.portfolio.privatespace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangePasswordRequest(
    @NotBlank(message = "Current password is required.")
    @Size(max = 200, message = "Password is too long.")
    String currentPassword,

    @NotBlank(message = "New password is required.")
    @Size(min = 10, max = 200, message = "New password must be between 10 and 200 characters.")
    String newPassword
) {}
