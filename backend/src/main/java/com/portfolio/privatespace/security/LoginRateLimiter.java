package com.portfolio.privatespace.security;

import com.portfolio.privatespace.config.AppProperties;
import com.portfolio.privatespace.exception.TooManyRequestsException;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class LoginRateLimiter {

    private final AppProperties properties;
    private final Map<String, Deque<Instant>> failuresByIp = new ConcurrentHashMap<>();

    public LoginRateLimiter(AppProperties properties) {
        this.properties = properties;
    }

    public void checkAllowed(String ipKey) {
        Instant now = Instant.now();
        Duration window = Duration.ofMinutes(properties.getRateLimit().getWindowMinutes());
        int maxAttempts = properties.getRateLimit().getMaxAttempts();

        Deque<Instant> deque = failuresByIp.computeIfAbsent(ipKey, k -> new ArrayDeque<>());
        synchronized (deque) {
            prune(deque, now, window);
            if (deque.size() >= maxAttempts) {
                Instant oldest = deque.peekFirst();
                long retryAfter = oldest == null
                    ? window.toSeconds()
                    : Math.max(1, Duration.between(now, oldest.plus(window)).toSeconds());
                throw new TooManyRequestsException(
                    "Too many failed login attempts. Please wait before trying again.",
                    retryAfter
                );
            }
        }
    }

    public void recordFailure(String ipKey) {
        Instant now = Instant.now();
        Duration window = Duration.ofMinutes(properties.getRateLimit().getWindowMinutes());
        Deque<Instant> deque = failuresByIp.computeIfAbsent(ipKey, k -> new ArrayDeque<>());
        synchronized (deque) {
            prune(deque, now, window);
            deque.addLast(now);
        }
    }

    public void reset(String ipKey) {
        failuresByIp.remove(ipKey);
    }

    private void prune(Deque<Instant> deque, Instant now, Duration window) {
        Instant cutoff = now.minus(window);
        while (!deque.isEmpty() && deque.peekFirst().isBefore(cutoff)) {
            deque.removeFirst();
        }
    }
}
