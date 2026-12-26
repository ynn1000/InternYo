package com.example.InternYo.dom.candidatura;

import com.example.InternYo.dom.candidatura.dtos.CandidaturaUpdateDTO;
import com.example.InternYo.dom.candidatura.dtos.CandidaturaResponseDTO;
import com.example.InternYo.dom.usuario.Usuario;
import com.example.InternYo.dom.usuario.UsuarioService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("candidaturas")
public class CandidaturaController {
    private final CandidaturaService candidaturaService;
    private final UsuarioService usuarioService;

    public CandidaturaController (CandidaturaService candidaturaService,  UsuarioService usuarioService) {
        this.candidaturaService = candidaturaService;
        this.usuarioService = usuarioService;
    }

    @GetMapping()
    public ResponseEntity<List<CandidaturaResponseDTO>> getCandidaturasByUser(Authentication authentication){
        List<CandidaturaResponseDTO> candidaturas = candidaturaService.getCandidaturasByUser(authentication);
        return ResponseEntity.ok(candidaturas);
    }

    @PostMapping()
    public ResponseEntity<CandidaturaResponseDTO> addCandidatura(@RequestBody CandidaturaUpdateDTO dados, Authentication authentication){
        CandidaturaResponseDTO candidatura = candidaturaService.addCandidatura(dados, authentication);
        return ResponseEntity.ok(candidatura);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<CandidaturaResponseDTO> atualizarCandidatura(@PathVariable UUID id, @RequestBody CandidaturaUpdateDTO dados, Authentication authentication){
        if(dados == null) return new ResponseEntity(HttpStatus.NOT_FOUND);
        CandidaturaResponseDTO candidatura = candidaturaService.updateCandidatura(id, dados, authentication);
        return ResponseEntity.ok(candidatura);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<CandidaturaResponseDTO> deleteCandidatura(@PathVariable UUID id, Authentication authentication){
        CandidaturaResponseDTO candidatura = candidaturaService.deleteCandidatura(id, authentication);
        return ResponseEntity.ok(candidatura);
    }
}




