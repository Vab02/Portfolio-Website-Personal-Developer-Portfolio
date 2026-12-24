package com.portfolio.privatespace.dto;

import com.portfolio.privatespace.entity.ThoughtEntry;
import java.time.Instant;

public record ThoughtResponse(
    Long id,
    String title,
    String content,
    boolean isDraft,
    Instant createdAt,
    Instant updatedAt
) {
    public static ThoughtResponse from(ThoughtEntry t) {
        return new ThoughtResponse(
            t.getId(), t.getTitle(), t.getContent(), t.isDraft(), t.getCreatedAt(), t.getUpdatedAt()
        );
    }
}
