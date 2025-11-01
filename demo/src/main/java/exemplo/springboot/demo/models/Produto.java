package exemplo.springboot.demo.models;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 100, nullable = false)
    private String nome;

    @Column(nullable = false)
    private Double custoProducao;

    @Column(nullable = false)
    private Double custoVenda;

    private LocalDateTime createdAt;

    private LocalDateTime dtdelete;

    public Produto() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Double getCustoProducao() {
        return custoProducao;
    }

    public void setCustoProducao(Double custoProducao) {
        this.custoProducao = custoProducao;
    }

    public Double getCustoVenda() {
        return custoVenda;
    }

    public void setCustoVenda(Double custoVenda) {
        this.custoVenda = custoVenda;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getDtDelete() {
        return dtdelete;
    }

    public void setDtDelete(LocalDateTime dtdelete) {
        this.dtdelete = dtdelete;
    }
}
