package pe.saludsf.saludsf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "signos_vitales")
public class SignoVital {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long pacienteId;

    private String fecha;

    private Double temperatura;

    private Integer presionArterial;

    private Integer frecuenciaCardiaca;

    private Integer frecuenciaRespiratoria;

    private Double peso;


    public SignoVital() {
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


    public Double getTemperatura() {
        return temperatura;
    }


    public Integer getPresionArterial() {
        return presionArterial;
    }


    public Integer getFrecuenciaCardiaca() {
        return frecuenciaCardiaca;
    }


    public Integer getFrecuenciaRespiratoria() {
        return frecuenciaRespiratoria;
    }


    public Double getPeso() {
        return peso;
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


    public void setTemperatura(Double temperatura) {
        this.temperatura = temperatura;
    }


    public void setPresionArterial(Integer presionArterial) {
        this.presionArterial = presionArterial;
    }


    public void setFrecuenciaCardiaca(Integer frecuenciaCardiaca) {
        this.frecuenciaCardiaca = frecuenciaCardiaca;
    }


    public void setFrecuenciaRespiratoria(Integer frecuenciaRespiratoria) {
        this.frecuenciaRespiratoria = frecuenciaRespiratoria;
    }


    public void setPeso(Double peso) {
        this.peso = peso;
    }

}