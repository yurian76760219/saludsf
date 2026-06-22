package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "historial_clinico")
public class HistorialClinico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "paciente_id", nullable = false)
    private Long pacienteId;

    @Column(nullable = false, length = 20)
    private String fecha;

    @Column(nullable = false, length = 150)
    private String medico;

    @Column(nullable = false, length = 200)
    private String motivo;

    @Column(nullable = false, length = 200)
    private String diagnostico;

    @Column(length = 300)
    private String receta;

    public HistorialClinico() {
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

    public String getMedico() {
        return medico;
    }

    public String getMotivo() {
        return motivo;
    }

    public String getDiagnostico() {
        return diagnostico;
    }

    public String getReceta() {
        return receta;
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

    public void setMedico(String medico) {
        this.medico = medico;
    }

    public void setMotivo(String motivo) {
        this.motivo = motivo;
    }

    public void setDiagnostico(String diagnostico) {
        this.diagnostico = diagnostico;
    }

    public void setReceta(String receta) {
        this.receta = receta;
    }
}