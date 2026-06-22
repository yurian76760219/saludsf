package pe.saludsf.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.Medico;

import java.util.List;

public interface MedicoRepository extends JpaRepository<Medico, Long> {

    boolean existsByDni(String dni);

    boolean existsByCmp(String cmp);

    List<Medico> findAllByOrderByIdDesc();
}