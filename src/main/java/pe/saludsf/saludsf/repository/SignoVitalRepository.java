package pe.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.SignoVital;

public interface SignoVitalRepository
        extends JpaRepository<SignoVital, Long> {

}