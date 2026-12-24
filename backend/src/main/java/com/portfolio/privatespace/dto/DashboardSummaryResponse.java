package com.portfolio.privatespace.dto;

import java.time.Instant;
import java.util.List;

public record DashboardSummaryResponse(
    long totalJournalEntries,
    long totalNotes,
    long activeGoals,
    long completedGoals,
    long totalMemories,
    long totalThoughts,
    List<ActivityItem> recentActivity
) {
    public record ActivityItem(
        String type,
        Long itemId,
        String title,
        Instant updatedAt
    ) {}
}
