package com.example.InternYo.dom.auth;

import jakarta.validation.constraints.NotBlank;

public record AuthRequestDTO(@NotBlank String email, @NotBlank String senha) {
}
