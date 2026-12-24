package com.portfolio.privatespace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record MemoryRequest(
    @NotBlank(message = "Title is required.")
    @Size(max = 180, message = "Title must be 180 characters or less.")
    String title,

    @NotBlank(message = "Description is required.")
    @Size(max = 50000, message = "Description is too long.")
    String description,

    @NotNull(message = "Memory date is required.")
    LocalDate memoryDate
) {}
