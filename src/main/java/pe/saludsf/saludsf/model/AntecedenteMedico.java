package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "antecedentes_medicos")
public class AntecedenteMedico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long pacienteId;

    private String antecedentesFamiliares;

    private String enfermedadesPrevias;

    private String cirugias;

    private String alergias;

    private String medicamentosActuales;


    public AntecedenteMedico() {
    }


    public Long getId() {
        return id;
    }

    public Long getPacienteId() {
        return pacienteId;
    }

    public String getAntecedentesFamiliares() {
        return antecedentesFamiliares;
    }

    public String getEnfermedadesPrevias() {
        return enfermedadesPrevias;
    }

    public String getCirugias() {
        return cirugias;
    }

    public String getAlergias() {
        return alergias;
    }

    public String getMedicamentosActuales() {
        return medicamentosActuales;
    }
}