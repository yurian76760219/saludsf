package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "evolucion_clinica")
public class EvolucionClinica {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long pacienteId;

    private String fecha;

    private String descripcion;

    private String medico;


    public EvolucionClinica() {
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


    public String getDescripcion() {
        return descripcion;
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


    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }


    public void setMedico(String medico) {
        this.medico = medico;
    }
}