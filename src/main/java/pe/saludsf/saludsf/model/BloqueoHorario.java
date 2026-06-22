package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "bloqueos_horarios")
public class BloqueoHorario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String medico;

    @Column(nullable = false, length = 20)
    private String dia;

    @Column(nullable = false, length = 10)
    private String hora;

    public BloqueoHorario() {
    }

    public Long getId() {
        return id;
    }

    public String getMedico() {
        return medico;
    }

    public String getDia() {
        return dia;
    }

    public String getHora() {
        return hora;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setMedico(String medico) {
        this.medico = medico;
    }

    public void setDia(String dia) {
        this.dia = dia;
    }

    public void setHora(String hora) {
        this.hora = hora;
    }
}