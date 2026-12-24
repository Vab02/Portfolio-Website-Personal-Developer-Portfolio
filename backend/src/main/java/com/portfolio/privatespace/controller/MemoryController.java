package com.portfolio.privatespace.controller;

import com.portfolio.privatespace.dto.MemoryRequest;
import com.portfolio.privatespace.dto.MemoryResponse;
import com.portfolio.privatespace.service.MemoryService;
import jakarta.validation.Valid;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/private/memories")
public class MemoryController {

    private final MemoryService service;

    public MemoryController(MemoryService service) {
        this.service = service;
    }

    @GetMapping
    public List<MemoryResponse> list() {
        return service.list();
    }

    @PostMapping
    public ResponseEntity<MemoryResponse> create(@Valid @RequestBody MemoryRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    @PutMapping("/{id}")
    public MemoryResponse update(@PathVariable Long id, @Valid @RequestBody MemoryRequest request) {
        return service.update(id, request);
    }

    @PostMapping(value = "/{id}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public MemoryResponse uploadImage(
        @PathVariable Long id,
        @RequestParam("file") MultipartFile file
    ) {
        return service.uploadImage(id, file);
    }

    @GetMapping("/image/{filename}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) {
        MemoryService.LoadedImage loaded = service.loadOwnedImage(filename);
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(loaded.contentType()))
            .body(loaded.resource());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
