package com.portfolio.privatespace.dto;

import com.portfolio.privatespace.entity.Goal;
import java.time.Instant;
import java.time.LocalDate;

public record GoalResponse(
    Long id,
    String title,
    String description,
    Goal.Horizon horizon,
    Goal.Status status,
    int progress,
    LocalDate targetDate,
    Instant createdAt,
    Instant updatedAt
) {
    public static GoalResponse from(Goal g) {
        return new GoalResponse(
            g.getId(), g.getTitle(), g.getDescription(), g.getHorizon(),
            g.getStatus(), g.getProgress(), g.getTargetDate(), g.getCreatedAt(), g.getUpdatedAt()
        );
    }
}
