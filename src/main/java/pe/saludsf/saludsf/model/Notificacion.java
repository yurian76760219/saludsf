package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "notificaciones")
public class Notificacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String tipo;

    @Column(nullable = false, length = 150)
    private String paciente;

    @Column(length = 20)
    private String tel;

    @Column(length = 20)
    private String fecha;

    @Column(length = 20)
    private String hora;

    @Column(length = 30)
    private String estado = "Enviada";

    @Column(length = 30)
    private String canal;

    @Column(length = 20)
    private String enviado;

    @Column(name = "created_at")
    private LocalDateTime created_at;

    @PrePersist
    public void prePersist() {
        if (estado == null || estado.isBlank()) {
            estado = "Enviada";
        }

        if (created_at == null) {
            created_at = LocalDateTime.now();
        }
    }

    public Notificacion() {
    }

    public Long getId() {
        return id;
    }

    public String getTipo() {
        return tipo;
    }

    public String getPaciente() {
        return paciente;
    }

    public String getTel() {
        return tel;
    }

    public String getFecha() {
        return fecha;
    }

    public String getHora() {
        return hora;
    }

    public String getEstado() {
        return estado;
    }

    public String getCanal() {
        return canal;
    }

    public String getEnviado() {
        return enviado;
    }

    public LocalDateTime getCreated_at() {
        return created_at;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public void setPaciente(String paciente) {
        this.paciente = paciente;
    }

    public void setTel(String tel) {
        this.tel = tel;
    }

    public void setFecha(String fecha) {
        this.fecha = fecha;
    }

    public void setHora(String hora) {
        this.hora = hora;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public void setCanal(String canal) {
        this.canal = canal;
    }

    public void setEnviado(String enviado) {
        this.enviado = enviado;
    }

    public void setCreated_at(LocalDateTime created_at) {
        this.created_at = created_at;
    }
}