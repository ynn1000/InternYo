package com.example.InternYo.dom.auth;

import com.example.InternYo.dom.auth.dtos.AuthRequestDTO;
import com.example.InternYo.dom.auth.dtos.AuthResponseDTO;
import com.example.InternYo.dom.usuario.Usuario;
import com.example.InternYo.dom.usuario.UsuarioRepository;
import com.example.InternYo.dom.usuario.dtos.UsuarioCreateDTO;
import com.example.InternYo.dom.usuario.enums.UsuarioRole;
import com.example.InternYo.infra.security.TokenService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UsuarioRepository usuarioRepository;
    private final AuthenticationManager authenticationManager;
    private final TokenService tokenService;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UsuarioRepository usuarioRepository, AuthenticationManager authenticationManager, TokenService tokenService, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.authenticationManager = authenticationManager;
        this.tokenService = tokenService;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthResponseDTO login(AuthRequestDTO dados) {
        var usernamePassword = new UsernamePasswordAuthenticationToken(dados.email(), dados.senha());
        var auth = this.authenticationManager.authenticate(usernamePassword);
        var token = tokenService.gerarToken((Usuario) auth.getPrincipal());

        return new AuthResponseDTO(token);
    }

    public boolean checkIfUserExists(String email) {
        return usuarioRepository.existsByEmail(email);
    }

    public AuthResponseDTO register(UsuarioCreateDTO dados) {
        String encryptedPassword = passwordEncoder.encode(dados.senha());
        Usuario usuario = new Usuario(dados.nome(), dados.email(), encryptedPassword);
        usuario.setRole(UsuarioRole.USER);
        usuarioRepository.save(usuario);
        var usernamePassword = new UsernamePasswordAuthenticationToken(dados.email(), dados.senha());
        var auth = this.authenticationManager.authenticate(usernamePassword);
        var token = tokenService.gerarToken((Usuario) auth.getPrincipal());

        return new AuthResponseDTO(token);
    }
}
