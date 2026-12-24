package com.portfolio.privatespace.repository;

import com.portfolio.privatespace.entity.ThoughtEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ThoughtEntryRepository extends JpaRepository<ThoughtEntry, Long> {

    List<ThoughtEntry> findByOwnerIdOrderByUpdatedAtDesc(Long ownerId);

    Optional<ThoughtEntry> findByIdAndOwnerId(Long id, Long ownerId);

    long countByOwnerId(Long ownerId);
}
