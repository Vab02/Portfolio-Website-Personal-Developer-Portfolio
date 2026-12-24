package com.portfolio.privatespace.repository;

import com.portfolio.privatespace.entity.PersonalNote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface PersonalNoteRepository extends JpaRepository<PersonalNote, Long> {

    List<PersonalNote> findByOwnerIdOrderByPinnedDescUpdatedAtDesc(Long ownerId);

    Optional<PersonalNote> findByIdAndOwnerId(Long id, Long ownerId);

    long countByOwnerId(Long ownerId);

    @Query("""
        SELECT n FROM PersonalNote n
        WHERE n.owner.id = :ownerId
          AND (:category IS NULL OR :category = '' OR LOWER(n.category) = LOWER(:category))
          AND (:q IS NULL OR :q = ''
               OR LOWER(n.title) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(n.content) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(COALESCE(n.tags, '')) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY n.pinned DESC, n.updatedAt DESC
        """)
    List<PersonalNote> searchNotes(
        @Param("ownerId") Long ownerId,
        @Param("category") String category,
        @Param("q") String query
    );
}
