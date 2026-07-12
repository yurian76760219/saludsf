package pe.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.HistoriaClinica;

import java.util.List;

public interface HistorialClinicoRepository
        extends JpaRepository<HistoriaClinica, Long> {


    List<HistoriaClinica> findByPacienteId(Long pacienteId);

}