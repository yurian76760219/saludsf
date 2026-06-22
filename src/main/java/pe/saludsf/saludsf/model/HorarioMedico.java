package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "horarios_medicos")
public class HorarioMedico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String medico;

    @Column(nullable = false, length = 20)
    private String dia;

    @Column(nullable = false, length = 30)
    private String turno;

    public HorarioMedico() {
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

    public String getTurno() {
        return turno;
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

    public void setTurno(String turno) {
        this.turno = turno;
    }
}