package com.portfolio.privatespace.dto;

import com.portfolio.privatespace.entity.PersonalNote;
import java.time.Instant;

public record NoteResponse(
    Long id,
    String title,
    String content,
    String category,
    String tags,
    boolean pinned,
    Instant createdAt,
    Instant updatedAt
) {
    public static NoteResponse from(PersonalNote n) {
        return new NoteResponse(
            n.getId(), n.getTitle(), n.getContent(), n.getCategory(),
            n.getTags(), n.isPinned(), n.getCreatedAt(), n.getUpdatedAt()
        );
    }
}
