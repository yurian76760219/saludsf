package pe.saludsf.controller;

import org.springframework.web.bind.annotation.*;

import pe.saludsf.saludsf.model.AntecedenteMedico;
import pe.saludsf.repository.AntecedenteMedicoRepository;

import java.util.List;


@RestController
@RequestMapping("/api/antecedentes")
public class AntecedenteMedicoApiController {


    private final AntecedenteMedicoRepository antecedenteRepository;


    public AntecedenteMedicoApiController(
            AntecedenteMedicoRepository antecedenteRepository
    ) {
        this.antecedenteRepository = antecedenteRepository;
    }


    // Listar todos los antecedentes
    @GetMapping
    public List<AntecedenteMedico> listar() {

        return antecedenteRepository.findAll();

    }


    // Buscar antecedentes por paciente
    @GetMapping("/paciente/{id}")
    public List<AntecedenteMedico> buscarPorPaciente(
            @PathVariable Long id
    ) {

        return antecedenteRepository.findByPacienteId(id);

    }


    // Registrar antecedente
    @PostMapping
    public AntecedenteMedico guardar(
            @RequestBody AntecedenteMedico antecedente
    ) {

        return antecedenteRepository.save(antecedente);

    }

}