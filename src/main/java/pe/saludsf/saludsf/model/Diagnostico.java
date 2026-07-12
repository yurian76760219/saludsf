package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "diagnosticos")
public class Diagnostico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long pacienteId;

    private String codigo;

    private String descripcion;

    private String fecha;


    public Diagnostico() {
    }


    public Long getId() {
        return id;
    }


    public Long getPacienteId() {
        return pacienteId;
    }


    public String getCodigo() {
        return codigo;
    }


    public String getDescripcion() {
        return descripcion;
    }


    public String getFecha() {
        return fecha;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public void setPacienteId(Long pacienteId) {
        this.pacienteId = pacienteId;
    }


    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }


    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }


    public void setFecha(String fecha) {
        this.fecha = fecha;
    }
}