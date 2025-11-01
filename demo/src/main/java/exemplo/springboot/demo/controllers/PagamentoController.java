package exemplo.springboot.demo.controllers;

import exemplo.springboot.demo.models.Pagamento;
import exemplo.springboot.demo.repositories.PagamentoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pagamento")
public class PagamentoController {
    @Autowired
    private PagamentoRepository repository;

    @PostMapping
    public Pagamento salvar(@RequestBody Pagamento pagamento) {
        return repository.save(pagamento);
    }

    @GetMapping
    public List<Pagamento> listar() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
