package com.portfolio.privatespace.service;

import com.portfolio.privatespace.dto.DashboardSummaryResponse;
import com.portfolio.privatespace.dto.DashboardSummaryResponse.ActivityItem;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.entity.Goal;
import com.portfolio.privatespace.repository.*;
import com.portfolio.privatespace.security.CurrentUserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class DashboardService {

    private final JournalEntryRepository journalRepo;
    private final PersonalNoteRepository noteRepo;
    private final GoalRepository goalRepo;
    private final MemoryRepository memoryRepo;
    private final ThoughtEntryRepository thoughtRepo;
    private final CurrentUserService currentUserService;

    public DashboardService(
        JournalEntryRepository journalRepo,
        PersonalNoteRepository noteRepo,
        GoalRepository goalRepo,
        MemoryRepository memoryRepo,
        ThoughtEntryRepository thoughtRepo,
        CurrentUserService currentUserService
    ) {
        this.journalRepo = journalRepo;
        this.noteRepo = noteRepo;
        this.goalRepo = goalRepo;
        this.memoryRepo = memoryRepo;
        this.thoughtRepo = thoughtRepo;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public DashboardSummaryResponse summary() {
        AdminUser owner = currentUserService.requireCurrentUser();
        Long id = owner.getId();

        List<ActivityItem> activity = new ArrayList<>();
        journalRepo.findByOwnerIdOrderByEntryDateDescUpdatedAtDesc(id).stream().limit(3)
            .forEach(e -> activity.add(new ActivityItem("journal", e.getId(), e.getTitle(), e.getUpdatedAt())));
        noteRepo.findByOwnerIdOrderByPinnedDescUpdatedAtDesc(id).stream().limit(3)
            .forEach(n -> activity.add(new ActivityItem("note", n.getId(), n.getTitle(), n.getUpdatedAt())));
        goalRepo.findByOwnerIdOrderByStatusAscTargetDateAscUpdatedAtDesc(id).stream().limit(3)
            .forEach(g -> activity.add(new ActivityItem("goal", g.getId(), g.getTitle(), g.getUpdatedAt())));
        memoryRepo.findByOwnerIdOrderByMemoryDateDescUpdatedAtDesc(id).stream().limit(3)
            .forEach(m -> activity.add(new ActivityItem("memory", m.getId(), m.getTitle(), m.getUpdatedAt())));
        thoughtRepo.findByOwnerIdOrderByUpdatedAtDesc(id).stream().limit(2)
            .forEach(t -> activity.add(new ActivityItem("thought", t.getId(), t.getTitle(), t.getUpdatedAt())));

        activity.sort(Comparator.comparing(ActivityItem::updatedAt).reversed());

        return new DashboardSummaryResponse(
            journalRepo.countByOwnerId(id),
            noteRepo.countByOwnerId(id),
            goalRepo.countByOwnerIdAndStatus(id, Goal.Status.PENDING),
            goalRepo.countByOwnerIdAndStatus(id, Goal.Status.COMPLETED),
            memoryRepo.countByOwnerId(id),
            thoughtRepo.countByOwnerId(id),
            activity.stream().limit(6).toList()
        );
    }
}
