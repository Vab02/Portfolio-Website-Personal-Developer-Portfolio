package com.portfolio.privatespace.repository;

import com.portfolio.privatespace.entity.Goal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GoalRepository extends JpaRepository<Goal, Long> {

    List<Goal> findByOwnerIdOrderByStatusAscTargetDateAscUpdatedAtDesc(Long ownerId);

    Optional<Goal> findByIdAndOwnerId(Long id, Long ownerId);

    long countByOwnerIdAndStatus(Long ownerId, Goal.Status status);
}
