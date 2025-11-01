package exemplo.springboot.demo.models;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class pontoEq {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Double custoFixo;

    @Column(nullable = false)
    private Double custoVariavelUnitario;

    @Column(nullable = false)
    private Double precoVendaUnitario;

    @Column(nullable = false)
    private Double pontoEquilibrioUnidades;

    private LocalDateTime createdAt;

    public pontoEq() {
        this.createdAt = LocalDateTime.now();
    }


    // Getters e Setters
    public Long getId() {
        return id;
    }


    public Double getCustoFixo() {
        return custoFixo;
    }

    public void setCustoFixo(Double custoFixo) {
        this.custoFixo = custoFixo;
    }

    public Double getCustoVariavelUnitario() {
        return custoVariavelUnitario;
    }

    public void setCustoVariavelUnitario(Double custoVariavelUnitario) {
        this.custoVariavelUnitario = custoVariavelUnitario;
    }

    public Double getPrecoVendaUnitario() {
        return precoVendaUnitario;
    }

    public void setPrecoVendaUnitario(Double precoVendaUnitario) {
        this.precoVendaUnitario = precoVendaUnitario;
    }

    public Double getPontoEquilibrioUnidades() {
        return pontoEquilibrioUnidades;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }


    
}