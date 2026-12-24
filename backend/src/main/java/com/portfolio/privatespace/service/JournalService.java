package com.portfolio.privatespace.service;

import com.portfolio.privatespace.dto.JournalRequest;
import com.portfolio.privatespace.dto.JournalResponse;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.entity.JournalEntry;
import com.portfolio.privatespace.exception.ResourceNotFoundException;
import com.portfolio.privatespace.repository.JournalEntryRepository;
import com.portfolio.privatespace.security.CurrentUserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class JournalService {

    private final JournalEntryRepository repository;
    private final CurrentUserService currentUserService;

    public JournalService(JournalEntryRepository repository, CurrentUserService currentUserService) {
        this.repository = repository;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public List<JournalResponse> list(String query) {
        AdminUser owner = currentUserService.requireCurrentUser();
        List<JournalEntry> entries = (query == null || query.isBlank())
            ? repository.findByOwnerIdOrderByEntryDateDescUpdatedAtDesc(owner.getId())
            : repository.searchByOwnerId(owner.getId(), query.trim());
        return entries.stream().map(JournalResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public JournalResponse get(Long id) {
        AdminUser owner = currentUserService.requireCurrentUser();
        return JournalResponse.from(findOwned(id, owner.getId()));
    }

    @Transactional
    public JournalResponse create(JournalRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        JournalEntry entry = new JournalEntry();
        entry.setOwner(owner);
        apply(entry, req);
        return JournalResponse.from(repository.save(entry));
    }

    @Transactional
    public JournalResponse update(Long id, JournalRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        JournalEntry entry = findOwned(id, owner.getId());
        apply(entry, req);
        return JournalResponse.from(repository.save(entry));
    }

    @Transactional
    public void delete(Long id) {
        AdminUser owner = currentUserService.requireCurrentUser();
        JournalEntry entry = findOwned(id, owner.getId());
        repository.delete(entry);
    }

    private JournalEntry findOwned(Long id, Long ownerId) {
        return repository.findByIdAndOwnerId(id, ownerId)
            .orElseThrow(() -> new ResourceNotFoundException("Journal entry not found."));
    }

    private void apply(JournalEntry entry, JournalRequest req) {
        entry.setTitle(req.title().trim());
        entry.setContent(req.content());
        entry.setEntryDate(req.entryDate());
        entry.setMood(req.mood() != null && !req.mood().isBlank() ? req.mood().trim() : null);
        entry.setDraft(Boolean.TRUE.equals(req.isDraft()));
    }
}
