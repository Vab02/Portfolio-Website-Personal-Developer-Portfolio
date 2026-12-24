package com.portfolio.privatespace.dto;

import com.portfolio.privatespace.entity.Goal;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record GoalRequest(
    @NotBlank(message = "Title is required.")
    @Size(max = 180, message = "Title must be 180 characters or less.")
    String title,

    @Size(max = 2000, message = "Description must be 2000 characters or less.")
    String description,

    Goal.Horizon horizon,

    Goal.Status status,

    @Min(value = 0, message = "Progress must be at least 0.")
    @Max(value = 100, message = "Progress cannot exceed 100.")
    Integer progress,

    LocalDate targetDate
) {}
