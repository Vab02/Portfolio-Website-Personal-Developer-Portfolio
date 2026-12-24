package com.portfolio.privatespace.service;

import com.portfolio.privatespace.config.AppProperties;
import com.portfolio.privatespace.exception.BadRequestException;
import com.portfolio.privatespace.exception.ResourceNotFoundException;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;

@Service
public class FileStorageService {

    private static final long MAX_BYTES = 5L * 1024 * 1024;
    private static final Pattern SAFE_FILENAME = Pattern.compile("^[0-9a-f\\-]{36}\\.(jpg|png|webp|gif)$");

    private static final Map<String, String> ALLOWED_CONTENT_TYPES = Map.of(
        "image/jpeg", "jpg",
        "image/png", "png",
        "image/webp", "webp",
        "image/gif", "gif"
    );

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("jpg", "jpeg", "png", "webp", "gif");

    private final Path uploadRoot;

    public FileStorageService(AppProperties properties) {
        this.uploadRoot = Paths.get(properties.getStorage().getUploadDir()).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.uploadRoot);
        } catch (IOException ex) {
            throw new IllegalStateException("Could not initialize private upload directory.", ex);
        }
    }

    public StoredFile storeImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Image file is required.");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new BadRequestException("Image file exceeds the 5 MB limit.");
        }

        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_CONTENT_TYPES.containsKey(contentType)) {
            throw new BadRequestException("Only JPEG, PNG, WebP, and GIF images are allowed.");
        }

        String originalName = file.getOriginalFilename();
        if (originalName != null && originalName.contains(".")) {
            String ext = originalName.substring(originalName.lastIndexOf('.') + 1).toLowerCase();
            if (!ALLOWED_EXTENSIONS.contains(ext)) {
                throw new BadRequestException("Invalid image file extension.");
            }
        }

        if (!hasValidImageSignature(file, contentType)) {
            throw new BadRequestException("File contents do not match a valid image format.");
        }

        String canonicalExt = ALLOWED_CONTENT_TYPES.get(contentType);
        String filename = UUID.randomUUID() + "." + canonicalExt;
        Path target = this.uploadRoot.resolve(filename).normalize();

        if (!target.startsWith(this.uploadRoot)) {
            throw new BadRequestException("Invalid storage path.");
        }

        try (InputStream in = file.getInputStream()) {
            Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
            return new StoredFile(filename, contentType);
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to store image.", ex);
        }
    }

    public Resource loadImage(String filename) {
        if (filename == null || !SAFE_FILENAME.matcher(filename).matches()) {
            throw new ResourceNotFoundException("Image not found.");
        }
        Path path = this.uploadRoot.resolve(filename).normalize();
        if (!path.startsWith(this.uploadRoot) || !Files.exists(path)) {
            throw new ResourceNotFoundException("Image not found.");
        }
        try {
            return new UrlResource(path.toUri());
        } catch (MalformedURLException ex) {
            throw new ResourceNotFoundException("Image not found.");
        }
    }

    public void deleteQuietly(String filename) {
        if (filename == null || !SAFE_FILENAME.matcher(filename).matches()) {
            return;
        }
        Path path = this.uploadRoot.resolve(filename).normalize();
        if (!path.startsWith(this.uploadRoot)) {
            return;
        }
        try {
            Files.deleteIfExists(path);
        } catch (IOException ignored) {
            // Avoid failing parent CRUD operation on missing/locked file
        }
    }

    private boolean hasValidImageSignature(MultipartFile file, String contentType) {
        byte[] header = new byte[12];
        try (InputStream in = file.getInputStream()) {
            int read = in.read(header);
            if (read < 4) return false;
        } catch (IOException ex) {
            return false;
        }

        return switch (contentType) {
            case "image/jpeg" -> (header[0] & 0xFF) == 0xFF && (header[1] & 0xFF) == 0xD8 && (header[2] & 0xFF) == 0xFF;
            case "image/png" -> (header[0] & 0xFF) == 0x89 && header[1] == 0x50 && header[2] == 0x4E && header[3] == 0x47;
            case "image/gif" -> header[0] == 'G' && header[1] == 'I' && header[2] == 'F' && header[3] == '8';
            case "image/webp" -> header[0] == 'R' && header[1] == 'I' && header[2] == 'F' && header[3] == 'F'
                && header[8] == 'W' && header[9] == 'E' && header[10] == 'B' && header[11] == 'P';
            default -> false;
        };
    }

    public record StoredFile(String filename, String contentType) {}
}
