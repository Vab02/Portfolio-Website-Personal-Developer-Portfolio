package com.portfolio.privatespace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record NoteRequest(
    @NotBlank(message = "Title is required.")
    @Size(max = 180, message = "Title must be 180 characters or less.")
    String title,

    @NotNull(message = "Content is required.")
    @Size(max = 100000, message = "Content is too long.")
    String content,

    @NotBlank(message = "Category is required.")
    @Size(max = 64, message = "Category must be 64 characters or less.")
    String category,

    @Size(max = 300, message = "Tags must be 300 characters or less.")
    String tags,

    Boolean pinned
) {}
