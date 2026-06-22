package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "citas")
public class Cita {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String paciente;

    @Column(nullable = false, length = 150)
    private String medico;

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false, length = 10)
    private String hora;

    @Column(nullable = false, length = 80)
    private String esp;

    @Column(length = 300)
    private String motivo;

    @Column(length = 30)
    private String estado = "Pendiente";

    @PrePersist
    public void prePersist() {
        if (estado == null || estado.isBlank()) {
            estado = "Pendiente";
        }
    }

    public Cita() {
    }

    public Long getId() {
        return id;
    }

    public String getPaciente() {
        return paciente;
    }

    public String getMedico() {
        return medico;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public String getHora() {
        return hora;
    }

    public String getEsp() {
        return esp;
    }

    public String getMotivo() {
        return motivo;
    }

    public String getEstado() {
        return estado;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setPaciente(String paciente) {
        this.paciente = paciente;
    }

    public void setMedico(String medico) {
        this.medico = medico;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public void setHora(String hora) {
        this.hora = hora;
    }

    public void setEsp(String esp) {
        this.esp = esp;
    }

    public void setMotivo(String motivo) {
        this.motivo = motivo;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }
}