package pe.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.Diagnostico;

public interface DiagnosticoRepository
        extends JpaRepository<Diagnostico, Long> {

}