package com.example.InternYo.dom.candidatura.dtos;

import com.example.InternYo.dom.candidatura.Candidatura;

import java.time.LocalDateTime;
import java.util.UUID;

public record CandidaturaResponseDTO(UUID id, String area, String titulo, String descricao, String tipo,String empresa, LocalDateTime dataAplicacao, String status) {
    public CandidaturaResponseDTO(Candidatura candidatura){
        this(candidatura.getId(), candidatura.getArea(), candidatura.getTitulo(), candidatura.getDescricao(), candidatura.getTipo(), candidatura.getEmpresa(), candidatura.getDataAplicacao(), candidatura.getStatus());
    }
}
