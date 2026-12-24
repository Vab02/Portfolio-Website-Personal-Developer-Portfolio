package com.portfolio.privatespace.service;

import com.portfolio.privatespace.dto.GoalRequest;
import com.portfolio.privatespace.dto.GoalResponse;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.entity.Goal;
import com.portfolio.privatespace.exception.ResourceNotFoundException;
import com.portfolio.privatespace.repository.GoalRepository;
import com.portfolio.privatespace.security.CurrentUserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class GoalService {

    private final GoalRepository repository;
    private final CurrentUserService currentUserService;

    public GoalService(GoalRepository repository, CurrentUserService currentUserService) {
        this.repository = repository;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public List<GoalResponse> list() {
        AdminUser owner = currentUserService.requireCurrentUser();
        return repository.findByOwnerIdOrderByStatusAscTargetDateAscUpdatedAtDesc(owner.getId())
            .stream().map(GoalResponse::from).toList();
    }

    @Transactional
    public GoalResponse create(GoalRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Goal goal = new Goal();
        goal.setOwner(owner);
        apply(goal, req);
        return GoalResponse.from(repository.save(goal));
    }

    @Transactional
    public GoalResponse update(Long id, GoalRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Goal goal = findOwned(id, owner.getId());
        apply(goal, req);
        return GoalResponse.from(repository.save(goal));
    }

    @Transactional
    public void delete(Long id) {
        AdminUser owner = currentUserService.requireCurrentUser();
        repository.delete(findOwned(id, owner.getId()));
    }

    private Goal findOwned(Long id, Long ownerId) {
        return repository.findByIdAndOwnerId(id, ownerId)
            .orElseThrow(() -> new ResourceNotFoundException("Goal not found."));
    }

    private void apply(Goal goal, GoalRequest req) {
        goal.setTitle(req.title().trim());
        goal.setDescription(req.description() != null ? req.description().trim() : null);
        goal.setHorizon(req.horizon() != null ? req.horizon() : Goal.Horizon.SHORT);
        Goal.Status status = req.status() != null ? req.status() : Goal.Status.PENDING;
        int progress = req.progress() != null ? req.progress() : (status == Goal.Status.COMPLETED ? 100 : 0);
        if (status == Goal.Status.COMPLETED) {
            progress = 100;
        }
        goal.setStatus(status);
        goal.setProgress(progress);
        goal.setTargetDate(req.targetDate());
    }
}
