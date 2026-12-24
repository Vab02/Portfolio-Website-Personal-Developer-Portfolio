package com.portfolio.privatespace.repository;

import com.portfolio.privatespace.entity.JournalEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface JournalEntryRepository extends JpaRepository<JournalEntry, Long> {

    List<JournalEntry> findByOwnerIdOrderByEntryDateDescUpdatedAtDesc(Long ownerId);

    Optional<JournalEntry> findByIdAndOwnerId(Long id, Long ownerId);

    long countByOwnerId(Long ownerId);

    @Query("""
        SELECT j FROM JournalEntry j
        WHERE j.owner.id = :ownerId
          AND (LOWER(j.title) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(j.content) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY j.entryDate DESC, j.updatedAt DESC
        """)
    List<JournalEntry> searchByOwnerId(@Param("ownerId") Long ownerId, @Param("q") String query);
}
