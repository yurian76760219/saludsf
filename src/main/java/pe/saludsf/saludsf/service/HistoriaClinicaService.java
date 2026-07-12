package pe.saludsf.saludsf.service;

import pe.saludsf.saludsf.repository.HistoriaClinicaRepository;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.HistoriaClinica;
import java.util.List;


@Service
public class HistoriaClinicaService {

    private final HistoriaClinicaRepository historiaClinicaRepository;

    public HistoriaClinicaService(HistoriaClinicaRepository historiaClinicaRepository) {
        this.historiaClinicaRepository = historiaClinicaRepository;
    }

    public List<HistoriaClinica> listar() {
        return historiaClinicaRepository.findAll();
    }
    public List<HistoriaClinica> listarPorPaciente(Long pacienteId) {
        return historiaClinicaRepository.findByPacienteId(pacienteId);
    }

    public HistoriaClinica crear(HistoriaClinica historiaClinica) {
        return historiaClinicaRepository.save(historiaClinica);
    }

    public HistoriaClinica buscarPorId(Long id) {
        return historiaClinicaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("La historia clínica no existe."));
    }

    public HistoriaClinica actualizar(Long id, HistoriaClinica datos) {
        HistoriaClinica historia = historiaClinicaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("La historia clínica no existe."));

        // Aquí luego agregaremos los campos que tenga HistoriaClinica

        return historiaClinicaRepository.save(historia);
    }

    public void eliminar(Long id) {
        if (!historiaClinicaRepository.existsById(id)) {
            throw new IllegalArgumentException("La historia clínica no existe.");
        }

        historiaClinicaRepository.deleteById(id);
    }
}