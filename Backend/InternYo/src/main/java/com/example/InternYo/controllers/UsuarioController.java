package com.example.InternYo.controllers;

import com.example.InternYo.dom.usuario.UsuarioResponseDTO;
import com.example.InternYo.dom.usuario.UsuarioUpdateDTO;
import com.example.InternYo.dom.usuario.Usuario;
import com.example.InternYo.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("usuarios")
public class UsuarioController {
    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping()
    public List<UsuarioResponseDTO> getAllUsuarios(){
        List<UsuarioResponseDTO> usuarios = usuarioRepository.findAll().stream().map(UsuarioResponseDTO::new).toList();
        return usuarios;
    }

    @GetMapping("/{id}")
    public UsuarioResponseDTO getUsuarioById(@PathVariable UUID id){
        Usuario usuario = usuarioRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuário não encontrado"));

        return new UsuarioResponseDTO(usuario);
    }

    @PatchMapping("/{id}")
    public void atualizarUsuario(@PathVariable UUID id, @RequestBody UsuarioUpdateDTO dados){
        Usuario usuario = usuarioRepository.findById(id).orElseThrow();

        if(dados.nome() != null){
            usuario.setNome(dados.nome());
        }

        if(dados.senha() != null){
            usuario.setSenha(dados.senha());
        }

        usuarioRepository.save(usuario);
    }

    @DeleteMapping("/{id}")
    public void deleteUsuario(@PathVariable UUID id){
        Usuario usuario = usuarioRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        usuarioRepository.delete(usuario);
    }
}
