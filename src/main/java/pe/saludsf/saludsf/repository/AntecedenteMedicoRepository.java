package pe.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.AntecedenteMedico;

import java.util.List;

public interface AntecedenteMedicoRepository
        extends JpaRepository<AntecedenteMedico, Long> {

    List<AntecedenteMedico> findByPacienteId(Long pacienteId);

}