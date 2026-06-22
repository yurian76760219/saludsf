package pe.saludsf.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.HistorialClinico;

import java.util.List;

public interface HistorialClinicoRepository extends JpaRepository<HistorialClinico, Long> {

    List<HistorialClinico> findAllByOrderByIdDesc();

    List<HistorialClinico> findByPacienteIdOrderByIdDesc(Long pacienteId);
}