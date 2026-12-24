package com.portfolio.privatespace.repository;

import com.portfolio.privatespace.entity.Memory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MemoryRepository extends JpaRepository<Memory, Long> {

    List<Memory> findByOwnerIdOrderByMemoryDateDescUpdatedAtDesc(Long ownerId);

    Optional<Memory> findByIdAndOwnerId(Long id, Long ownerId);

    Optional<Memory> findByOwnerIdAndImageFilename(Long ownerId, String imageFilename);

    long countByOwnerId(Long ownerId);
}
