package com.example.InternYo.dom.candidatura;

import com.example.InternYo.dom.candidatura.dtos.CandidaturaResponseDTO;
import com.example.InternYo.dom.candidatura.dtos.CandidaturaUpdateDTO;
import com.example.InternYo.dom.usuario.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
public class CandidaturaService {
    @Autowired
    private final CandidaturaRepository candidaturaRepository;

    public CandidaturaService(CandidaturaRepository candidaturaRepository) {
        this.candidaturaRepository = candidaturaRepository;
    }

    public List<CandidaturaResponseDTO> getCandidaturasByUser(Authentication authentication){
        Usuario usuario = (Usuario) authentication.getPrincipal();
        List<CandidaturaResponseDTO> candidaturas = candidaturaRepository.findByUsuarioId(usuario.getId()).stream().map(CandidaturaResponseDTO::new).toList();
        return candidaturas;
    }

    public CandidaturaResponseDTO addCandidatura(CandidaturaUpdateDTO dados, Authentication authentication){
        Usuario usuario =  (Usuario) authentication.getPrincipal();
        var candidatura = new Candidatura(dados);
        candidatura.setUsuario(usuario);
        candidaturaRepository.save(candidatura);
        return new CandidaturaResponseDTO(candidatura);
    }

    public CandidaturaResponseDTO updateCandidatura(UUID id, CandidaturaUpdateDTO dados, Authentication authentication){
        Usuario usuario = (Usuario) authentication.getPrincipal();
        Candidatura candidatura = candidaturaRepository.findByIdAndUsuarioId(id, usuario.getId());

        if(dados.area() != null) candidatura.setArea(dados.area());
        if(dados.tipo() != null) candidatura.setTipo(dados.tipo());
        if(dados.titulo() != null) candidatura.setTitulo(dados.titulo());
        if(dados.descricao() != null) candidatura.setDescricao(dados.descricao());
        if(dados.empresa() != null) candidatura.setEmpresa(dados.empresa());
        if(dados.status() != null) candidatura.setStatus(dados.status());
        if(dados.dataAplicacao() != null) candidatura.setDataAplicacao(dados.dataAplicacao());
        candidaturaRepository.save(candidatura);
        return new CandidaturaResponseDTO(candidatura);
    }

    public CandidaturaResponseDTO deleteCandidatura(UUID id, Authentication authentication){
        Usuario usuario = (Usuario) authentication.getPrincipal();
        Candidatura candidatura = candidaturaRepository.findByIdAndUsuarioId(id, usuario.getId());
        if(candidatura == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Candidatura não encontrada");

        CandidaturaResponseDTO feedback = new CandidaturaResponseDTO(candidatura);
        candidaturaRepository.delete(candidatura);
        return feedback;
    }
}
