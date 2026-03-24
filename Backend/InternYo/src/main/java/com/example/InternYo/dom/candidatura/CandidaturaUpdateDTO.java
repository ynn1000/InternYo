package com.example.InternYo.dom.candidatura;

import java.time.LocalDateTime;
import java.util.UUID;

public record CandidaturaUpdateDTO(UUID usuarioID, String area, String tipo, String titulo, String descricao, String empresa, String status, LocalDateTime dataAplicacao) {
}
