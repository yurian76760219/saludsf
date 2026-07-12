package pe.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.EvolucionClinica;

public interface EvolucionClinicaRepository
        extends JpaRepository<EvolucionClinica, Long> {

}