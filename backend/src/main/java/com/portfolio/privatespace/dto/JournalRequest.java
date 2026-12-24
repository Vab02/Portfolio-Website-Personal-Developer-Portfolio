package com.portfolio.privatespace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record JournalRequest(
    @NotBlank(message = "Title is required.")
    @Size(max = 180, message = "Title must be 180 characters or less.")
    String title,

    @NotNull(message = "Content is required.")
    @Size(max = 100000, message = "Content is too long.")
    String content,

    @NotNull(message = "Entry date is required.")
    LocalDate entryDate,

    @Size(max = 32, message = "Mood must be 32 characters or less.")
    String mood,

    Boolean isDraft
) {}
