package com.example.InternYo.infra.rateLimit;

import com.example.InternYo.dom.usuario.Usuario;
import io.github.bucket4j.Bucket;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class ThrottlingFilter extends OncePerRequestFilter {

    private final RateLimitService rateLimitService;

    public ThrottlingFilter(RateLimitService rateLimitService) {
        this.rateLimitService = rateLimitService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getServletPath();

        RateLimitType type;
        String key;

        if (path.equals("/auth/login")) {
            type = RateLimitType.LOGIN;
            key = request.getHeader("CF-Connecting-IP");

            if (key == null || key.isBlank()) {
                key = request.getRemoteAddr();
            }

        } else if (path.equals("/auth/register")) {
            type = RateLimitType.REGISTER;
            key = request.getHeader("CF-Connecting-IP");

            if (key == null || key.isBlank()) {
                key = request.getRemoteAddr();
            }

        } else {
            Authentication authentication =
                    SecurityContextHolder.getContext().getAuthentication();

            if (authentication == null ||
                    !(authentication.getPrincipal() instanceof Usuario usuario)) {

                filterChain.doFilter(request, response);
                return;
            }

            type = RateLimitType.AUTHENTICATED;
            key = usuario.getId().toString();
        }

        System.out.println("========== RATE LIMIT DEBUG ==========");
        System.out.println("METHOD: " + request.getMethod());
        System.out.println("PATH: " + path);
        System.out.println("TYPE: " + type);
        System.out.println("REMOTE ADDR: " + request.getRemoteAddr());
        System.out.println("INSTANCE: " +
                System.identityHashCode(rateLimitService));
        System.out.println("KEY: " + key);

        Bucket bucket = rateLimitService.resolveBucket(key, type);

        System.out.println("TOKENS BEFORE: " + bucket.getAvailableTokens());

        boolean consumed = bucket.tryConsume(1);

        System.out.println("CONSUMED: " + consumed);
        System.out.println("TOKENS AFTER: " + bucket.getAvailableTokens());

        if (consumed) {
            filterChain.doFilter(request, response);
        } else {
            System.out.println("BLOCKED: HTTP 429");

            response.setStatus(429);
            response.setContentType("application/json");
            response.getWriter().write(
                    "{\"error\":\"Too many requests. Try again later.\"}"
            );
        }

        System.out.println("======================================");
    }
}
