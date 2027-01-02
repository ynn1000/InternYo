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
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        System.out.println("THROTTLING FILTER EXECUTED");
        System.out.println("PATH: " + request.getServletPath());
        String path = request.getServletPath();
        RateLimitType type;
        String key;

        if (path.equals("/auth/login")) {
            type = RateLimitType.LOGIN;
            key = request.getRemoteAddr();

        } else if (path.equals("/auth/register")) {
            type = RateLimitType.REGISTER;
            key = request.getRemoteAddr();

        } else {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication == null || !(authentication.getPrincipal() instanceof Usuario usuario)) {
                filterChain.doFilter(request, response);
                return;
            }

            type = RateLimitType.AUTHENTICATED;
            key = usuario.getId().toString();
        }

        Bucket bucket = rateLimitService.resolveBucket(key, type);

        System.out.println("TYPE: " + type);
        System.out.println("TOKENS: " + bucket.getAvailableTokens());
        if (bucket.tryConsume(1)) {
            filterChain.doFilter(request, response);
        } else {
            response.setStatus(429);
            response.setContentType("application/json");
            response.getWriter().write(
                    "{\"error\":\"Too many requests. Try again later.\"}"
            );
        }
    }
}