package exemplo.springboot.demo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import exemplo.springboot.demo.models.custoFixo;
import exemplo.springboot.demo.repositories.CustoFixoRepository;

import java.util.List;

@RestController
@RequestMapping("/custofixo")
public class CustoFixoController {

    @Autowired
    private CustoFixoRepository repository;

    @PostMapping
    public custoFixo salvarCusto(@RequestBody custoFixo custo) {
        return repository.save(custo);
    }

    @GetMapping
    public List<custoFixo> listarCustos() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
