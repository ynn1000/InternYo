package com.example.InternYo.dom.usuario;

import com.example.InternYo.dom.usuario.dtos.UsuarioUpdateDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
public class UsuarioService {
    @Autowired
    private UsuarioRepository usuarioRepository;

    public List<Usuario> getAllUsuarios(){
        List<Usuario> usuarios = usuarioRepository.findAll();
        return usuarios;
    }

    public Usuario getUsuarioById(UUID id){
        Usuario usuario = usuarioRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuário não encontrado"));
        return usuario;
    }

    public Usuario atualizarUsuario(UUID id, UsuarioUpdateDTO dados) {
        PasswordEncoder encoder = new BCryptPasswordEncoder();

        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Usuário não encontrado"
                ));

        if (dados.nome() != null) {
            usuario.setNome(dados.nome());
        }

        if (dados.senha() != null) {
            usuario.setSenha(encoder.encode(dados.senha()));
        }

        return usuarioRepository.save(usuario);
    }

    public void deletarUsuario(UUID id){
        Usuario usuario = usuarioRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        usuarioRepository.delete(usuario);
    }
}
