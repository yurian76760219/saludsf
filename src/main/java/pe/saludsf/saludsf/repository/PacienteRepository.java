package pe.saludsf.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.Paciente;

import java.util.List;

public interface PacienteRepository extends JpaRepository<Paciente, Long> {

    boolean existsByDni(String dni);

    List<Paciente> findAllByOrderByIdDesc();
}