package com.portfolio.privatespace.service;

import com.portfolio.privatespace.dto.MemoryRequest;
import com.portfolio.privatespace.dto.MemoryResponse;
import com.portfolio.privatespace.entity.AdminUser;
import com.portfolio.privatespace.entity.Memory;
import com.portfolio.privatespace.exception.ResourceNotFoundException;
import com.portfolio.privatespace.repository.MemoryRepository;
import com.portfolio.privatespace.security.CurrentUserService;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
public class MemoryService {

    private final MemoryRepository repository;
    private final FileStorageService storageService;
    private final CurrentUserService currentUserService;

    public MemoryService(
        MemoryRepository repository,
        FileStorageService storageService,
        CurrentUserService currentUserService
    ) {
        this.repository = repository;
        this.storageService = storageService;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public List<MemoryResponse> list() {
        AdminUser owner = currentUserService.requireCurrentUser();
        return repository.findByOwnerIdOrderByMemoryDateDescUpdatedAtDesc(owner.getId())
            .stream().map(MemoryResponse::from).toList();
    }

    @Transactional
    public MemoryResponse create(MemoryRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Memory memory = new Memory();
        memory.setOwner(owner);
        apply(memory, req);
        return MemoryResponse.from(repository.save(memory));
    }

    @Transactional
    public MemoryResponse update(Long id, MemoryRequest req) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Memory memory = findOwned(id, owner.getId());
        apply(memory, req);
        return MemoryResponse.from(repository.save(memory));
    }

    @Transactional
    public MemoryResponse uploadImage(Long id, MultipartFile file) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Memory memory = findOwned(id, owner.getId());
        String oldFilename = memory.getImageFilename();

        FileStorageService.StoredFile stored = storageService.storeImage(file);
        memory.setImageFilename(stored.filename());
        memory.setImageContentType(stored.contentType());
        Memory saved = repository.save(memory);

        if (oldFilename != null) {
            storageService.deleteQuietly(oldFilename);
        }
        return MemoryResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public LoadedImage loadOwnedImage(String filename) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Memory memory = repository.findByOwnerIdAndImageFilename(owner.getId(), filename)
            .orElseThrow(() -> new ResourceNotFoundException("Image not found."));
        Resource resource = storageService.loadImage(filename);
        String contentType = memory.getImageContentType() != null
            ? memory.getImageContentType()
            : "application/octet-stream";
        return new LoadedImage(resource, contentType);
    }

    @Transactional
    public void delete(Long id) {
        AdminUser owner = currentUserService.requireCurrentUser();
        Memory memory = findOwned(id, owner.getId());
        String filename = memory.getImageFilename();
        repository.delete(memory);
        if (filename != null) {
            storageService.deleteQuietly(filename);
        }
    }

    private Memory findOwned(Long id, Long ownerId) {
        return repository.findByIdAndOwnerId(id, ownerId)
            .orElseThrow(() -> new ResourceNotFoundException("Memory not found."));
    }

    private void apply(Memory memory, MemoryRequest req) {
        memory.setTitle(req.title().trim());
        memory.setDescription(req.description().trim());
        memory.setMemoryDate(req.memoryDate());
    }

    public record LoadedImage(Resource resource, String contentType) {}
}
