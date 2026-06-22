package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.Notificacion;
import pe.saludsf.saludsf.repository.NotificacionRepository;

import java.util.List;

@Service
public class NotificacionService {

    private final NotificacionRepository notificacionRepository;

    public NotificacionService(NotificacionRepository notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    public List<Notificacion> listar() {
        return notificacionRepository.findAllByOrderByIdDesc();
    }

    public Notificacion crear(Notificacion notificacion) {
        validarNotificacion(notificacion);

        if (notificacion.getEstado() == null || notificacion.getEstado().isBlank()) {
            notificacion.setEstado("Enviada");
        }

        return notificacionRepository.save(notificacion);
    }

    public void eliminar(Long id) {
        if (!notificacionRepository.existsById(id)) {
            throw new IllegalArgumentException("La notificación no existe.");
        }

        notificacionRepository.deleteById(id);
    }

    private void validarNotificacion(Notificacion notificacion) {
        if (notificacion.getTipo() == null || notificacion.getTipo().isBlank()) {
            throw new IllegalArgumentException("El tipo de notificación es obligatorio.");
        }

        if (notificacion.getPaciente() == null || notificacion.getPaciente().isBlank()) {
            throw new IllegalArgumentException("El paciente es obligatorio.");
        }

        if (notificacion.getCanal() == null || notificacion.getCanal().isBlank()) {
            throw new IllegalArgumentException("El canal es obligatorio.");
        }
    }
}