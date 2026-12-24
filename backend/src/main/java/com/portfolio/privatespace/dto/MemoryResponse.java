package com.portfolio.privatespace.dto;

import com.portfolio.privatespace.entity.Memory;
import java.time.Instant;
import java.time.LocalDate;

public record MemoryResponse(
    Long id,
    String title,
    String description,
    LocalDate memoryDate,
    String imageUrl,
    Instant createdAt,
    Instant updatedAt
) {
    public static MemoryResponse from(Memory m) {
        String url = (m.getImageFilename() != null && !m.getImageFilename().isBlank())
            ? "/api/private/memories/image/" + m.getImageFilename()
            : null;
        return new MemoryResponse(
            m.getId(), m.getTitle(), m.getDescription(), m.getMemoryDate(),
            url, m.getCreatedAt(), m.getUpdatedAt()
        );
    }
}
