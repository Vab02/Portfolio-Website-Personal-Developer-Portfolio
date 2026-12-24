package com.portfolio.privatespace.controller;

import com.portfolio.privatespace.dto.ThoughtRequest;
import com.portfolio.privatespace.dto.ThoughtResponse;
import com.portfolio.privatespace.service.ThoughtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/private/thoughts")
public class ThoughtController {

    private final ThoughtService service;

    public ThoughtController(ThoughtService service) {
        this.service = service;
    }

    @GetMapping
    public List<ThoughtResponse> list() {
        return service.list();
    }

    @PostMapping
    public ResponseEntity<ThoughtResponse> create(@Valid @RequestBody ThoughtRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    @PutMapping("/{id}")
    public ThoughtResponse update(@PathVariable Long id, @Valid @RequestBody ThoughtRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
