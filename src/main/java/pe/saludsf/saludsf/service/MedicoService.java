package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.Medico;
import pe.saludsf.saludsf.repository.MedicoRepository;

import java.util.List;

@Service
public class MedicoService {

    private final MedicoRepository medicoRepository;

    public MedicoService(MedicoRepository medicoRepository) {
        this.medicoRepository = medicoRepository;
    }

    public List<Medico> listar() {
        return medicoRepository.findAllByOrderByIdDesc();
    }

    public Medico crear(Medico medico) {
        validarMedico(medico);

        if (medicoRepository.existsByDni(medico.getDni())) {
            throw new IllegalArgumentException("Ya existe un médico con ese DNI.");
        }

        if (medicoRepository.existsByCmp(medico.getCmp())) {
            throw new IllegalArgumentException("Ya existe un médico con ese CMP.");
        }

        return medicoRepository.save(medico);
    }

    public Medico actualizar(Long id, Medico datos) {
        Medico medico = medicoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("El médico no existe."));

        medico.setNombre(datos.getNombre());
        medico.setDni(datos.getDni());
        medico.setCmp(datos.getCmp());
        medico.setEspecialidad(datos.getEspecialidad());
        medico.setTelefono(datos.getTelefono());
        medico.setCorreo(datos.getCorreo());
        medico.setConsultorio(datos.getConsultorio());
        medico.setEstado(datos.getEstado());
        medico.setTurno_inicial(datos.getTurno_inicial());

        validarMedico(medico);

        return medicoRepository.save(medico);
    }

    public void eliminar(Long id) {
        if (!medicoRepository.existsById(id)) {
            throw new IllegalArgumentException("El médico no existe.");
        }

        medicoRepository.deleteById(id);
    }

    private void validarMedico(Medico medico) {
        if (medico.getNombre() == null || medico.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre del médico es obligatorio.");
        }

        if (medico.getDni() == null || medico.getDni().isBlank()) {
            throw new IllegalArgumentException("El DNI del médico es obligatorio.");
        }

        if (medico.getDni().length() != 8) {
            throw new IllegalArgumentException("El DNI debe tener 8 dígitos.");
        }

        if (medico.getCmp() == null || medico.getCmp().isBlank()) {
            throw new IllegalArgumentException("El CMP del médico es obligatorio.");
        }

        if (medico.getEspecialidad() == null || medico.getEspecialidad().isBlank()) {
            throw new IllegalArgumentException("La especialidad del médico es obligatoria.");
        }
    }
}