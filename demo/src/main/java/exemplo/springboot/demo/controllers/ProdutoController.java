package exemplo.springboot.demo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import exemplo.springboot.demo.models.Produto;
import exemplo.springboot.demo.repositories.ProdutoRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/produto")
public class ProdutoController {

    @Autowired
    private ProdutoRepository repository;

    @PostMapping
    public Produto salvarProduto(@RequestBody Produto produto) {
        System.out.println(">> Produto recebido: " + produto.getNome());
        return repository.save(produto); // retorna o objeto salvo, com ID
    }

    @GetMapping
    public List<Produto> listarProdutos() {
        return repository.findAll();
    }

@PutMapping("/{id}/delete")
public ResponseEntity<?> marcarComoExcluido(@PathVariable Long id) {
    return repository.findById(id).map(produto -> {
        produto.setDtDelete(LocalDateTime.now()); // grava data/hora atual
        repository.save(produto);
        return ResponseEntity.ok("Produto excluído com sucesso.");
        }).orElse(ResponseEntity.notFound().build());
    }
}

