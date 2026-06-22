package pe.saludsf.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.BloqueoHorario;

import java.util.List;
import java.util.Optional;

public interface BloqueoHorarioRepository extends JpaRepository<BloqueoHorario, Long> {

    List<BloqueoHorario> findAllByOrderByIdDesc();

    Optional<BloqueoHorario> findByMedicoAndDiaAndHora(String medico, String dia, String hora);

    boolean existsByMedicoAndDiaAndHora(String medico, String dia, String hora);

    void deleteByMedicoAndDiaAndHora(String medico, String dia, String hora);
}