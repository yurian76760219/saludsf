package pe.saludsf.saludsf.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pe.saludsf.saludsf.model.BloqueoHorario;
import pe.saludsf.saludsf.model.HorarioMedico;
import pe.saludsf.saludsf.service.DisponibilidadService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/disponibilidad")
public class DisponibilidadApiController {

    private final DisponibilidadService disponibilidadService;

    public DisponibilidadApiController(DisponibilidadService disponibilidadService) {
        this.disponibilidadService = disponibilidadService;
    }

    @GetMapping("/horarios")
    public List<HorarioMedico> listarHorarios() {
        return disponibilidadService.listarHorarios();
    }

    @PostMapping("/horarios")
    public ResponseEntity<?> guardarHorario(@RequestBody HorarioMedico horario) {
        try {
            HorarioMedico horarioGuardado = disponibilidadService.guardarHorario(horario);
            return ResponseEntity.ok(horarioGuardado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", e.getMessage()));
        }
    }

    @GetMapping("/bloqueos")
    public List<BloqueoHorario> listarBloqueos() {
        return disponibilidadService.listarBloqueos();
    }

    @PostMapping("/bloqueos/alternar")
    public ResponseEntity<?> alternarBloqueo(@RequestBody BloqueoHorario bloqueo) {
        try {
            String mensaje = disponibilidadService.alternarBloqueo(bloqueo);
            return ResponseEntity.ok(Map.of("mensaje", mensaje));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", e.getMessage()));
        }
    }
}