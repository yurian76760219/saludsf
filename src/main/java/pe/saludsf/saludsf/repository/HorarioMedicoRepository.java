package pe.saludsf.saludsf.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.saludsf.saludsf.model.HorarioMedico;

import java.util.List;
import java.util.Optional;

public interface HorarioMedicoRepository extends JpaRepository<HorarioMedico, Long> {

    List<HorarioMedico> findAllByOrderByIdDesc();

    Optional<HorarioMedico> findByMedicoAndDia(String medico, String dia);

    void deleteByMedicoAndDia(String medico, String dia);
}