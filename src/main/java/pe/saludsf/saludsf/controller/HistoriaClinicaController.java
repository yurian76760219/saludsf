package pe.saludsf.saludsf.controller;

import org.springframework.web.bind.annotation.*;

import pe.saludsf.saludsf.model.HistoriaClinica;
import pe.saludsf.saludsf.service.HistoriaClinicaService;

import java.util.List;

@RestController
@RequestMapping("/api/historial")
@CrossOrigin
public class HistoriaClinicaController {

    private final HistoriaClinicaService historiaClinicaService;


    public HistoriaClinicaController(HistoriaClinicaService historiaClinicaService) {
        this.historiaClinicaService = historiaClinicaService;
    }


    // =====================================================
    // LISTAR TODAS LAS HISTORIAS CLÍNICAS
    // GET: /api/historial
    // =====================================================
    @GetMapping
    public List<HistoriaClinica> listarHistorias() {

        return historiaClinicaService.listar();

    }


    // =====================================================
    // BUSCAR HISTORIA CLÍNICA POR ID
    // GET: /api/historial/{id}
    // =====================================================
    @GetMapping("/{id}")
    public HistoriaClinica buscarPorId(
            @PathVariable Long id) {

        return historiaClinicaService.buscarPorId(id);

    }


    // =====================================================
    // BUSCAR HISTORIAS POR PACIENTE
    // GET: /api/historial/paciente/{pacienteId}
    // =====================================================
    @GetMapping("/paciente/{pacienteId}")
    public List<HistoriaClinica> listarPorPaciente(
            @PathVariable Long pacienteId) {

        return historiaClinicaService.listarPorPaciente(pacienteId);

    }


    // =====================================================
    // CREAR HISTORIA CLÍNICA
    // POST: /api/historial
    // =====================================================
    @PostMapping
    public HistoriaClinica guardarHistoria(
            @RequestBody HistoriaClinica historia) {

        return historiaClinicaService.crear(historia);

    }


    // =====================================================
    // ACTUALIZAR HISTORIA CLÍNICA
    // PUT: /api/historial/{id}
    // =====================================================
    @PutMapping("/{id}")
    public HistoriaClinica actualizarHistoria(
            @PathVariable Long id,
            @RequestBody HistoriaClinica historia) {

        return historiaClinicaService.actualizar(id, historia);

    }


    // =====================================================
    // ELIMINAR HISTORIA CLÍNICA
    // DELETE: /api/historial/{id}
    // =====================================================
    @DeleteMapping("/{id}")
    public String eliminarHistoria(
            @PathVariable Long id) {

        historiaClinicaService.eliminar(id);

        return "Historia clínica eliminada correctamente";

    }

}