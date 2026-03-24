package com.example.InternYo.repositories;

import com.example.InternYo.dom.candidatura.Candidatura;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CandidaturaRepository extends JpaRepository<Candidatura, UUID> {
    public List<Candidatura> findByUsuarioId(UUID id);
    public Candidatura findByIdAndUsuarioId(UUID id, UUID usuarioId);
}
