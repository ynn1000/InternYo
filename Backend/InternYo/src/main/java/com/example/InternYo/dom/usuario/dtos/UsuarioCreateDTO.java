package com.example.InternYo.dom.usuario.dtos;

import jakarta.validation.constraints.NotBlank;

public record UsuarioCreateDTO(@NotBlank String nome, @NotBlank String email, @NotBlank String senha) {
}
