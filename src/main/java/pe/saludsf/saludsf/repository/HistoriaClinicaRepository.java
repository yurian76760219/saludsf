package pe.saludsf.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.HistoriaClinica;

import java.util.List;

public interface HistoriaClinicaRepository extends JpaRepository<HistoriaClinica, Long> {

    List<HistoriaClinica> findByPacienteId(Long pacienteId);

}