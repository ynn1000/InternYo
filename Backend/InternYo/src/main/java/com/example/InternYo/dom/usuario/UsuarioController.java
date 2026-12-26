package com.example.InternYo.dom.usuario;

import com.example.InternYo.dom.usuario.dtos.UsuarioResponseDTO;
import com.example.InternYo.dom.usuario.dtos.UsuarioUpdateDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("usuarios")
public class UsuarioController {
    private UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping()
    public ResponseEntity<List<UsuarioResponseDTO>> getAllUsuarios(){
        List<UsuarioResponseDTO> usuarios = usuarioService.getAllUsuarios().stream().map(UsuarioResponseDTO::new).toList();
        return ResponseEntity.ok(usuarios);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponseDTO> getUsuarioById(@PathVariable UUID id){
        UsuarioResponseDTO usuario = new UsuarioResponseDTO(
                usuarioService.getUsuarioById(id)
        );
        return ResponseEntity.ok(usuario);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<UsuarioResponseDTO> atualizarUsuario(@PathVariable UUID id, @RequestBody UsuarioUpdateDTO dados){
        UsuarioResponseDTO usuario = new UsuarioResponseDTO(usuarioService.atualizarUsuario(id, dados));
        return  ResponseEntity.ok(usuario);
    }

    @DeleteMapping("/{id}")
    public void deletarUsuario(@PathVariable UUID id){
        usuarioService.deletarUsuario(id);
    }
}
