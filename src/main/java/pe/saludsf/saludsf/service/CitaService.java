package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.Cita;
import pe.saludsf.saludsf.repository.CitaRepository;

import java.util.List;

@Service
public class CitaService {

    private final CitaRepository citaRepository;

    public CitaService(CitaRepository citaRepository) {
        this.citaRepository = citaRepository;
    }

    public List<Cita> listar() {
        return citaRepository.findAllByOrderByIdDesc();
    }

    public Cita crear(Cita cita) {
        validarCita(cita);

        if (cita.getEstado() == null || cita.getEstado().isBlank()) {
            cita.setEstado("Pendiente");
        }

        return citaRepository.save(cita);
    }

    public Cita actualizar(Long id, Cita datos) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("La cita no existe."));

        cita.setPaciente(datos.getPaciente());
        cita.setMedico(datos.getMedico());
        cita.setFecha(datos.getFecha());
        cita.setHora(datos.getHora());
        cita.setEsp(datos.getEsp());
        cita.setMotivo(datos.getMotivo());
        cita.setEstado(datos.getEstado());

        validarCita(cita);

        return citaRepository.save(cita);
    }

    public void eliminar(Long id) {
        if (!citaRepository.existsById(id)) {
            throw new IllegalArgumentException("La cita no existe.");
        }

        citaRepository.deleteById(id);
    }

    private void validarCita(Cita cita) {
        if (cita.getPaciente() == null || cita.getPaciente().isBlank()) {
            throw new IllegalArgumentException("El paciente es obligatorio.");
        }

        if (cita.getMedico() == null || cita.getMedico().isBlank()) {
            throw new IllegalArgumentException("El médico es obligatorio.");
        }

        if (cita.getFecha() == null) {
            throw new IllegalArgumentException("La fecha de la cita es obligatoria.");
        }

        if (cita.getHora() == null || cita.getHora().isBlank()) {
            throw new IllegalArgumentException("La hora de la cita es obligatoria.");
        }

        if (cita.getEsp() == null || cita.getEsp().isBlank()) {
            throw new IllegalArgumentException("La especialidad es obligatoria.");
        }
    }
}