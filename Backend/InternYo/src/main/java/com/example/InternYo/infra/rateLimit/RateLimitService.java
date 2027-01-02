
package com.example.InternYo.infra.rateLimit;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitService {

    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();

    public Bucket resolveBucket(String key, RateLimitType type) {
        String bucketKey = type.name() + ":" + key;

        return buckets.computeIfAbsent(bucketKey, k -> createBucket(type));
    }

    private Bucket createBucket(RateLimitType type) {
        Bandwidth limit = switch (type) {
            case LOGIN -> Bandwidth.classic(5, Refill.intervally(5, Duration.ofMinutes(1)));
            case REGISTER -> Bandwidth.classic(3, Refill.intervally(3, Duration.ofMinutes(10)));
            case AUTHENTICATED -> Bandwidth.classic(60, Refill.intervally(60, Duration.ofMinutes(1)));
        };

        return Bucket.builder().addLimit(limit).build();
    }
}
