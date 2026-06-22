package pe.saludsf.saludsf.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pe.saludsf.saludsf.model.HistorialClinico;
import pe.saludsf.saludsf.service.HistorialClinicoService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/historial")
public class HistorialClinicoApiController {

    private final HistorialClinicoService historialClinicoService;

    public HistorialClinicoApiController(HistorialClinicoService historialClinicoService) {
        this.historialClinicoService = historialClinicoService;
    }

    @GetMapping
    public List<HistorialClinico> listar() {
        return historialClinicoService.listar();
    }

    @GetMapping("/paciente/{pacienteId}")
    public List<HistorialClinico> listarPorPaciente(@PathVariable Long pacienteId) {
        return historialClinicoService.listarPorPaciente(pacienteId);
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody HistorialClinico historial) {
        try {
            HistorialClinico nuevoHistorial = historialClinicoService.crear(historial);
            return ResponseEntity.ok(nuevoHistorial);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @RequestBody HistorialClinico historial) {
        try {
            HistorialClinico historialActualizado = historialClinicoService.actualizar(id, historial);
            return ResponseEntity.ok(historialActualizado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        try {
            historialClinicoService.eliminar(id);
            return ResponseEntity.ok(Map.of("mensaje", "Historial clínico eliminado correctamente."));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", e.getMessage()));
        }
    }
}