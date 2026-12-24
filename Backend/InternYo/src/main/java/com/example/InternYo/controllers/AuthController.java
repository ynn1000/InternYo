package com.example.InternYo.controllers;

import com.example.InternYo.dom.auth.AuthRequestDTO;
import com.example.InternYo.dom.auth.AuthResponseDTO;
import com.example.InternYo.dom.usuario.*;
import com.example.InternYo.infra.security.TokenService;
import com.example.InternYo.repositories.UsuarioRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("auth")
public class AuthController {
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private UsuarioRepository  usuarioRepository;
    @Autowired
    private TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity login(@RequestBody @Valid AuthRequestDTO dados){

        var usernamePassword = new UsernamePasswordAuthenticationToken(dados.email(), dados.senha());
        var auth = this.authenticationManager.authenticate(usernamePassword);
        var token = tokenService.gerarToken((Usuario) auth.getPrincipal());

        return ResponseEntity.status(HttpStatus.OK).body(new AuthResponseDTO(token));
    }

    @PostMapping("/register")
    public ResponseEntity addUsuario(@RequestBody @Valid UsuarioCreateDTO dados){
            if(usuarioRepository.existsByEmail(dados.email())){
                return ResponseEntity.status(HttpStatus.CONFLICT).body("Email em uso");
            }

            if(dados.senha().length() < 8){
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Senha fraca");
            }

            String encryptedPassword = new BCryptPasswordEncoder().encode(dados.senha());
            Usuario usuario = new Usuario(dados.nome(), dados.email(), encryptedPassword);
            usuario.setRole(UsuarioRole.USER);

            usuarioRepository.save(usuario);

            var usernamePassword = new UsernamePasswordAuthenticationToken(dados.email(), dados.senha());
            var auth = this.authenticationManager.authenticate(usernamePassword);
            var token = tokenService.gerarToken((Usuario) auth.getPrincipal());
            return ResponseEntity.status(HttpStatus.CREATED).body(new AuthResponseDTO(token));
    }
}

