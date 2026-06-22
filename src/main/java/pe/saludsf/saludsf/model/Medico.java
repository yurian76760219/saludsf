package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "medicos")
public class Medico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(nullable = false, unique = true, length = 8)
    private String dni;

    @Column(nullable = false, unique = true, length = 20)
    private String cmp;

    @Column(nullable = false, length = 80)
    private String especialidad;

    @Column(length = 20)
    private String telefono;

    @Column(length = 120)
    private String correo;

    @Column(length = 50)
    private String consultorio;

    @Column(length = 20)
    private String estado = "Activo";

    @Column(name = "turno_inicial", length = 30)
    private String turno_inicial;

    @Column(name = "created_at")
    private LocalDateTime created_at;

    @PrePersist
    public void prePersist() {
        if (created_at == null) {
            created_at = LocalDateTime.now();
        }

        if (estado == null || estado.isBlank()) {
            estado = "Activo";
        }
    }

    public Medico() {
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getDni() {
        return dni;
    }

    public String getCmp() {
        return cmp;
    }

    public String getEspecialidad() {
        return especialidad;
    }

    public String getTelefono() {
        return telefono;
    }

    public String getCorreo() {
        return correo;
    }

    public String getConsultorio() {
        return consultorio;
    }

    public String getEstado() {
        return estado;
    }

    public String getTurno_inicial() {
        return turno_inicial;
    }

    public LocalDateTime getCreated_at() {
        return created_at;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setDni(String dni) {
        this.dni = dni;
    }

    public void setCmp(String cmp) {
        this.cmp = cmp;
    }

    public void setEspecialidad(String especialidad) {
        this.especialidad = especialidad;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public void setConsultorio(String consultorio) {
        this.consultorio = consultorio;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public void setTurno_inicial(String turno_inicial) {
        this.turno_inicial = turno_inicial;
    }

    public void setCreated_at(LocalDateTime created_at) {
        this.created_at = created_at;
    }
}