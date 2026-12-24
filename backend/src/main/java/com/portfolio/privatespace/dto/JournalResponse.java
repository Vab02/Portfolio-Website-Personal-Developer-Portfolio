package com.portfolio.privatespace.dto;

import com.portfolio.privatespace.entity.JournalEntry;
import java.time.Instant;
import java.time.LocalDate;

public record JournalResponse(
    Long id,
    String title,
    String content,
    LocalDate entryDate,
    String mood,
    boolean isDraft,
    Instant createdAt,
    Instant updatedAt
) {
    public static JournalResponse from(JournalEntry e) {
        return new JournalResponse(
            e.getId(), e.getTitle(), e.getContent(), e.getEntryDate(),
            e.getMood(), e.isDraft(), e.getCreatedAt(), e.getUpdatedAt()
        );
    }
}
