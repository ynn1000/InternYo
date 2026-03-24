package com.example.InternYo.controllers;

import com.example.InternYo.dom.candidatura.CandidaturaUpdateDTO;
import com.example.InternYo.dom.candidatura.CandidaturaResponseDTO;
import com.example.InternYo.dom.candidatura.Candidatura;
import com.example.InternYo.dom.usuario.Usuario;
import com.example.InternYo.repositories.CandidaturaRepository;
import com.example.InternYo.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("candidaturas")
public class CandidaturaController {
    @Autowired
    CandidaturaRepository candidaturaRepository;
    @Autowired
    UsuarioRepository usuarioRepository;

    @GetMapping()
    public List<CandidaturaResponseDTO> getCandidaturasByUser(Authentication authentication){
        Usuario usuario = (Usuario) authentication.getPrincipal();

        List<CandidaturaResponseDTO> candidaturas = candidaturaRepository.findByUsuarioId(usuario.getId()).stream().map(CandidaturaResponseDTO::new).toList();
        return candidaturas;
    }

    @PostMapping()
    public ResponseEntity addCandidatura(@RequestBody CandidaturaUpdateDTO dados, Authentication authentication){
        Usuario usuario =  (Usuario) authentication.getPrincipal();
        var candidatura = new Candidatura(dados);
        candidatura.setUsuario(usuario);

        System.out.println("tipo recebido: " + dados.tipo());
        System.out.println("candidatura tipo: " + candidatura.getTipo());
        candidaturaRepository.save(candidatura);
        return new ResponseEntity(HttpStatus.CREATED);
    }

    @PatchMapping("/{id}")
    public ResponseEntity atualizarCandidatura(@PathVariable UUID id, @RequestBody CandidaturaUpdateDTO dados, Authentication authentication){
        Usuario usuario = (Usuario) authentication.getPrincipal();
        Candidatura candidatura = candidaturaRepository.findByIdAndUsuarioId(id, usuario.getId());
        if(candidatura == null){
            return new ResponseEntity(HttpStatus.NOT_FOUND);
        }

        if(dados.area() != null){
            candidatura.setArea(dados.area());
        }

        if(dados.tipo() != null){
            candidatura.setTipo(dados.tipo());
        }

        if(dados.titulo() != null){
            candidatura.setTitulo(dados.titulo());
        }

        if(dados.descricao() != null){
            candidatura.setDescricao(dados.descricao());
        }

        if(dados.empresa() != null){
            candidatura.setEmpresa(dados.empresa());
        }

        if(dados.status() != null){
            candidatura.setStatus(dados.status());
        }

        if(dados.dataAplicacao() != null){
            candidatura.setDataAplicacao(dados.dataAplicacao());
        }

        candidaturaRepository.save(candidatura);
        return new ResponseEntity(HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity deleteCandidatura(@PathVariable UUID id, Authentication authentication){
        Usuario usuario = (Usuario) authentication.getPrincipal();
        Candidatura candidatura = candidaturaRepository.findByIdAndUsuarioId(id, usuario.getId());
        if(candidatura == null){
            return new ResponseEntity(HttpStatus.NOT_FOUND);
        }

        candidaturaRepository.delete(candidatura);
        return new ResponseEntity(HttpStatus.OK);
    }
}




