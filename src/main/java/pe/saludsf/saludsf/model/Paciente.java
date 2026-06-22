package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "pacientes")
public class Paciente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(nullable = false, unique = true, length = 8)
    private String dni;

    @Column(length = 20)
    private String tel;

    @Column(length = 20)
    private String sexo;

    @Column(length = 20)
    private String estado = "Activo";

    @Column(length = 120)
    private String email;

    @Column(length = 200)
    private String dir;

    @Column(name = "fecha_nac")
    private LocalDate fecha_nac;

    @PrePersist
    public void prePersist() {
        if (estado == null || estado.isBlank()) {
            estado = "Activo";
        }
    }

    public Paciente() {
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

    public String getTel() {
        return tel;
    }

    public String getSexo() {
        return sexo;
    }

    public String getEstado() {
        return estado;
    }

    public String getEmail() {
        return email;
    }

    public String getDir() {
        return dir;
    }

    public LocalDate getFecha_nac() {
        return fecha_nac;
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

    public void setTel(String tel) {
        this.tel = tel;
    }

    public void setSexo(String sexo) {
        this.sexo = sexo;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setDir(String dir) {
        this.dir = dir;
    }

    public void setFecha_nac(LocalDate fecha_nac) {
        this.fecha_nac = fecha_nac;
    }
}