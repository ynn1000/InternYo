package com.example.InternYo.dom.auth;

import com.example.InternYo.dom.auth.dtos.AuthRequestDTO;
import com.example.InternYo.dom.auth.dtos.AuthResponseDTO;
import com.example.InternYo.dom.usuario.dtos.UsuarioCreateDTO;
import jakarta.validation.Valid;
import org.springframework.security.core.AuthenticationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("auth")
public class AuthController {
    private AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody @Valid AuthRequestDTO dados){
        try {
            AuthResponseDTO feedback = authService.login(dados);
            return ResponseEntity.ok(feedback);
        } catch (AuthenticationException exception) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Email ou senha inválidos."));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(@RequestBody @Valid UsuarioCreateDTO dados){
            if(authService.checkIfUserExists(dados.email())) return ResponseEntity.status(HttpStatus.CONFLICT).build();
            if(dados.senha().length() < 8) return ResponseEntity.badRequest().build();
            return ResponseEntity.ok(authService.register(dados));
    }
}

