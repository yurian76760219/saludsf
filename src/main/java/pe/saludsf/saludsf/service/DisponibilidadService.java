package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.saludsf.saludsf.model.BloqueoHorario;
import pe.saludsf.saludsf.model.HorarioMedico;
import pe.saludsf.saludsf.repository.BloqueoHorarioRepository;
import pe.saludsf.saludsf.repository.HorarioMedicoRepository;

import java.util.List;

@Service
public class DisponibilidadService {

    private final HorarioMedicoRepository horarioMedicoRepository;
    private final BloqueoHorarioRepository bloqueoHorarioRepository;

    public DisponibilidadService(HorarioMedicoRepository horarioMedicoRepository,
                                 BloqueoHorarioRepository bloqueoHorarioRepository) {
        this.horarioMedicoRepository = horarioMedicoRepository;
        this.bloqueoHorarioRepository = bloqueoHorarioRepository;
    }

    public List<HorarioMedico> listarHorarios() {
        return horarioMedicoRepository.findAllByOrderByIdDesc();
    }

    @Transactional
    public HorarioMedico guardarHorario(HorarioMedico horario) {
        validarHorario(horario);

        horarioMedicoRepository.deleteByMedicoAndDia(
                horario.getMedico(),
                horario.getDia()
        );

        return horarioMedicoRepository.save(horario);
    }

    public List<BloqueoHorario> listarBloqueos() {
        return bloqueoHorarioRepository.findAllByOrderByIdDesc();
    }

    @Transactional
    public String alternarBloqueo(BloqueoHorario bloqueo) {
        validarBloqueo(bloqueo);

        boolean existe = bloqueoHorarioRepository.existsByMedicoAndDiaAndHora(
                bloqueo.getMedico(),
                bloqueo.getDia(),
                bloqueo.getHora()
        );

        if (existe) {
            bloqueoHorarioRepository.deleteByMedicoAndDiaAndHora(
                    bloqueo.getMedico(),
                    bloqueo.getDia(),
                    bloqueo.getHora()
            );

            return "Horario liberado correctamente.";
        }

        bloqueoHorarioRepository.save(bloqueo);

        return "Horario bloqueado correctamente.";
    }

    private void validarHorario(HorarioMedico horario) {
        if (horario.getMedico() == null || horario.getMedico().isBlank()) {
            throw new IllegalArgumentException("El médico es obligatorio.");
        }

        if (horario.getDia() == null || horario.getDia().isBlank()) {
            throw new IllegalArgumentException("El día es obligatorio.");
        }

        if (horario.getTurno() == null || horario.getTurno().isBlank()) {
            throw new IllegalArgumentException("El turno es obligatorio.");
        }
    }

    private void validarBloqueo(BloqueoHorario bloqueo) {
        if (bloqueo.getMedico() == null || bloqueo.getMedico().isBlank()) {
            throw new IllegalArgumentException("El médico es obligatorio.");
        }

        if (bloqueo.getDia() == null || bloqueo.getDia().isBlank()) {
            throw new IllegalArgumentException("El día es obligatorio.");
        }

        if (bloqueo.getHora() == null || bloqueo.getHora().isBlank()) {
            throw new IllegalArgumentException("La hora es obligatoria.");
        }
    }
}