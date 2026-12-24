package com.portfolio.privatespace.service;

import com.portfolio.privatespace.dto.NoteRequest;
import com.portfolio.privatespace.dto.NoteResponse;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.entity.PersonalNote;
import com.portfolio.privatespace.exception.ResourceNotFoundException;
import com.portfolio.privatespace.repository.PersonalNoteRepository;
import com.portfolio.privatespace.security.CurrentUserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NoteService {

    private final PersonalNoteRepository repository;
    private final CurrentUserService currentUserService;

    public NoteService(PersonalNoteRepository repository, CurrentUserService currentUserService) {
        this.repository = repository;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public List<NoteResponse> list(String category, String query) {
        AdminUser owner = currentUserService.requireCurrentUser();
        List<PersonalNote> notes = ((category == null || category.isBlank()) && (query == null || query.isBlank()))
            ? repository.findByOwnerIdOrderByPinnedDescUpdatedAtDesc(owner.getId())
            : repository.searchNotes(
                owner.getId(),
                category != null ? category.trim() : "",
                query != null ? query.trim() : ""
            );
        return notes.stream().map(NoteResponse::from).toList();
    }

    @Transactional
    public NoteResponse create(NoteRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        PersonalNote note = new PersonalNote();
        note.setOwner(owner);
        apply(note, req);
        return NoteResponse.from(repository.save(note));
    }

    @Transactional
    public NoteResponse update(Long id, NoteRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        PersonalNote note = findOwned(id, owner.getId());
        apply(note, req);
        return NoteResponse.from(repository.save(note));
    }

    @Transactional
    public void delete(Long id) {
        AdminUser owner = currentUserService.requireCurrentUser();
        repository.delete(findOwned(id, owner.getId()));
    }

    private PersonalNote findOwned(Long id, Long ownerId) {
        return repository.findByIdAndOwnerId(id, ownerId)
            .orElseThrow(() -> new ResourceNotFoundException("Note not found."));
    }

    private void apply(PersonalNote note, NoteRequest req) {
        note.setTitle(req.title().trim());
        note.setContent(req.content());
        note.setCategory(req.category().trim());
        note.setTags(req.tags() != null ? req.tags().trim() : null);
        note.setPinned(Boolean.TRUE.equals(req.pinned()));
    }
}
