package com.example.InternYo.dom.usuario;

import jakarta.validation.constraints.NotBlank;

public record UsuarioCreateDTO(@NotBlank String nome, @NotBlank String email, @NotBlank String senha) {
}
