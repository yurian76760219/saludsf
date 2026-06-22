package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.Paciente;
import pe.saludsf.saludsf.repository.PacienteRepository;

import java.util.List;

@Service
public class PacienteService {

    private final PacienteRepository pacienteRepository;

    public PacienteService(PacienteRepository pacienteRepository) {
        this.pacienteRepository = pacienteRepository;
    }

    public List<Paciente> listar() {
        return pacienteRepository.findAllByOrderByIdDesc();
    }

    public Paciente crear(Paciente paciente) {
        validarPaciente(paciente);

        if (pacienteRepository.existsByDni(paciente.getDni())) {
            throw new IllegalArgumentException("Ya existe un paciente con ese DNI.");
        }

        return pacienteRepository.save(paciente);
    }

    public Paciente actualizar(Long id, Paciente datos) {
        Paciente paciente = pacienteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("El paciente no existe."));

        paciente.setNombre(datos.getNombre());
        paciente.setDni(datos.getDni());
        paciente.setTel(datos.getTel());
        paciente.setSexo(datos.getSexo());
        paciente.setEstado(datos.getEstado());
        paciente.setEmail(datos.getEmail());
        paciente.setDir(datos.getDir());
        paciente.setFecha_nac(datos.getFecha_nac());

        validarPaciente(paciente);

        return pacienteRepository.save(paciente);
    }

    public void eliminar(Long id) {
        if (!pacienteRepository.existsById(id)) {
            throw new IllegalArgumentException("El paciente no existe.");
        }

        pacienteRepository.deleteById(id);
    }

    private void validarPaciente(Paciente paciente) {
        if (paciente.getNombre() == null || paciente.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre del paciente es obligatorio.");
        }

        if (paciente.getDni() == null || paciente.getDni().isBlank()) {
            throw new IllegalArgumentException("El DNI del paciente es obligatorio.");
        }

        if (paciente.getDni().length() != 8) {
            throw new IllegalArgumentException("El DNI debe tener 8 dígitos.");
        }

        if (paciente.getSexo() == null || paciente.getSexo().isBlank()) {
            throw new IllegalArgumentException("El sexo del paciente es obligatorio.");
        }
    }
}