package com.example.InternYo.dom.usuario.dtos;

import com.example.InternYo.dom.usuario.Usuario;

import java.time.LocalDateTime;
import java.util.UUID;

public record UsuarioResponseDTO(UUID id, String nome, LocalDateTime criacao) {
    public UsuarioResponseDTO(Usuario usuario) {
        this(usuario.getId(), usuario.getNome(), usuario.getCriacao());
    }
}
