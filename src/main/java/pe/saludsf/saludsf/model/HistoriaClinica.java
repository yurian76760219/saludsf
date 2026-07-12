package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "historial_clinico")
public class HistoriaClinica {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(name = "paciente_id")
    private Long pacienteId;


    private String fecha;


    @Column(name = "motivo")
    private String motivoConsulta;


    private String observaciones;


    private String diagnostico;


    private String medico;


    public HistoriaClinica() {
    }


    public Long getId() {
        return id;
    }


    public Long getPacienteId() {
        return pacienteId;
    }


    public String getFecha() {
        return fecha;
    }


    public String getMotivoConsulta() {
        return motivoConsulta;
    }


    public String getObservaciones() {
        return observaciones;
    }


    public String getDiagnostico() {
        return diagnostico;
    }


    public String getMedico() {
        return medico;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public void setPacienteId(Long pacienteId) {
        this.pacienteId = pacienteId;
    }


    public void setFecha(String fecha) {
        this.fecha = fecha;
    }


    public void setMotivoConsulta(String motivoConsulta) {
        this.motivoConsulta = motivoConsulta;
    }


    public void setObservaciones(String observaciones) {
        this.observaciones = observaciones;
    }


    public void setDiagnostico(String diagnostico) {
        this.diagnostico = diagnostico;
    }


    public void setMedico(String medico) {
        this.medico = medico;
    }
}