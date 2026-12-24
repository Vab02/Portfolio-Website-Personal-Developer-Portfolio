package com.portfolio.privatespace.service;

import com.portfolio.privatespace.dto.ThoughtRequest;
import com.portfolio.privatespace.dto.ThoughtResponse;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.entity.ThoughtEntry;
import com.portfolio.privatespace.exception.ResourceNotFoundException;
import com.portfolio.privatespace.repository.ThoughtEntryRepository;
import com.portfolio.privatespace.security.CurrentUserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ThoughtService {

    private final ThoughtEntryRepository repository;
    private final CurrentUserService currentUserService;

    public ThoughtService(ThoughtEntryRepository repository, CurrentUserService currentUserService) {
        this.repository = repository;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public List<ThoughtResponse> list() {
        AdminUser owner = currentUserService.requireCurrentUser();
        return repository.findByOwnerIdOrderByUpdatedAtDesc(owner.getId())
            .stream().map(ThoughtResponse::from).toList();
    }

    @Transactional
    public ThoughtResponse create(ThoughtRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        ThoughtEntry entry = new ThoughtEntry();
        entry.setOwner(owner);
        apply(entry, req);
        return ThoughtResponse.from(repository.save(entry));
    }

    @Transactional
    public ThoughtResponse update(Long id, ThoughtRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        ThoughtEntry entry = repository.findByIdAndOwnerId(id, owner.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Thought draft not found."));
        apply(entry, req);
        return ThoughtResponse.from(repository.save(entry));
    }

    @Transactional
    public void delete(Long id) {
        AdminUser owner = currentUserService.requireCurrentUser();
        ThoughtEntry entry = repository.findByIdAndOwnerId(id, owner.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Thought draft not found."));
        repository.delete(entry);
    }

    private void apply(ThoughtEntry entry, ThoughtRequest req) {
        entry.setTitle(req.title().trim());
        entry.setContent(req.content());
        entry.setDraft(req.isDraft() == null || req.isDraft());
    }
}
