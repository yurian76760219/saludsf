package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.HistorialClinico;
import pe.saludsf.saludsf.repository.HistorialClinicoRepository;

import java.util.List;

@Service
public class HistorialClinicoService {

    private final HistorialClinicoRepository historialClinicoRepository;

    public HistorialClinicoService(HistorialClinicoRepository historialClinicoRepository) {
        this.historialClinicoRepository = historialClinicoRepository;
    }

    public List<HistorialClinico> listar() {
        return historialClinicoRepository.findAllByOrderByIdDesc();
    }

    public List<HistorialClinico> listarPorPaciente(Long pacienteId) {
        return historialClinicoRepository.findByPacienteIdOrderByIdDesc(pacienteId);
    }

    public HistorialClinico crear(HistorialClinico historial) {
        validarHistorial(historial);
        return historialClinicoRepository.save(historial);
    }

    public HistorialClinico actualizar(Long id, HistorialClinico datos) {
        HistorialClinico historial = historialClinicoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("El historial clínico no existe."));

        historial.setPacienteId(datos.getPacienteId());
        historial.setFecha(datos.getFecha());
        historial.setMedico(datos.getMedico());
        historial.setMotivo(datos.getMotivo());
        historial.setDiagnostico(datos.getDiagnostico());
        historial.setReceta(datos.getReceta());

        validarHistorial(historial);

        return historialClinicoRepository.save(historial);
    }

    public void eliminar(Long id) {
        if (!historialClinicoRepository.existsById(id)) {
            throw new IllegalArgumentException("El historial clínico no existe.");
        }

        historialClinicoRepository.deleteById(id);
    }

    private void validarHistorial(HistorialClinico historial) {
        if (historial.getPacienteId() == null) {
            throw new IllegalArgumentException("El paciente es obligatorio.");
        }

        if (historial.getFecha() == null || historial.getFecha().isBlank()) {
            throw new IllegalArgumentException("La fecha es obligatoria.");
        }

        if (historial.getMedico() == null || historial.getMedico().isBlank()) {
            throw new IllegalArgumentException("El médico es obligatorio.");
        }

        if (historial.getMotivo() == null || historial.getMotivo().isBlank()) {
            throw new IllegalArgumentException("El motivo es obligatorio.");
        }

        if (historial.getDiagnostico() == null || historial.getDiagnostico().isBlank()) {
            throw new IllegalArgumentException("El diagnóstico es obligatorio.");
        }
    }
}