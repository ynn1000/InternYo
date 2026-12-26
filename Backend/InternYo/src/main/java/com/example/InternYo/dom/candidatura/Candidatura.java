package com.example.InternYo.dom.candidatura;

import com.example.InternYo.dom.candidatura.dtos.CandidaturaUpdateDTO;
import com.example.InternYo.dom.usuario.Usuario;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Table(name = "candidaturas")
@Entity(name = "candidatura")
@Data
public class Candidatura {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 100)
    private String area;

    @Column(nullable = false, length = 50)
    private String tipo;

    @Column(nullable = false, length = 100)
    private String titulo;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String descricao;

    @Column(nullable = false, length = 100)
    private String empresa;

    @Column(nullable = false)
    private LocalDateTime dataAplicacao;

    @Column(nullable = false)
    private String status;

    @PrePersist
    public void prePersist() {
        this.dataAplicacao = LocalDateTime.now();
    }

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    public Candidatura() {
    }

    public Candidatura(CandidaturaUpdateDTO dados) {
        this.area = dados.area();
        this.tipo = dados.tipo();
        this.titulo = dados.titulo();
        this.descricao = dados.descricao();
        this.empresa = dados.empresa();
        this.status = dados.status();
    }
}
