package com.portfolio.privatespace.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ThoughtRequest(
    @NotBlank(message = "Title is required.")
    @Size(max = 180, message = "Title must be 180 characters or less.")
    String title,

    @NotNull(message = "Content is required.")
    @Size(max = 200000, message = "Content is too long.")
    String content,

    Boolean isDraft
) {}
