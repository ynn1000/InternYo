package com.example.InternYo.dom.auth;

import com.example.InternYo.dom.usuario.*;
import com.example.InternYo.dom.usuario.dtos.UsuarioCreateDTO;
import com.example.InternYo.infra.security.TokenService;
import com.example.InternYo.dom.usuario.UsuarioRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("auth")
public class AuthController {
    private AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody @Valid AuthRequestDTO dados){
        AuthResponseDTO feedback = authService.login(dados);
        return ResponseEntity.ok(feedback);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(@RequestBody @Valid UsuarioCreateDTO dados){
            if(authService.checkIfUserExists(dados.email())) return ResponseEntity.status(HttpStatus.CONFLICT).build();
            if(dados.senha().length() < 8) return ResponseEntity.badRequest().build();
            return ResponseEntity.ok(authService.register(dados));
    }
}

