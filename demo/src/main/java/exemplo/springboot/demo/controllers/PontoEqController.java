package exemplo.springboot.demo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import exemplo.springboot.demo.models.pontoEq;
import exemplo.springboot.demo.repositories.PontoEqRepository;

import java.util.List;

@RestController
@RequestMapping("/ponto")
public class PontoEqController {

    @Autowired
    private PontoEqRepository repository;

    @PostMapping
    public pontoEq salvarPonto(@RequestBody pontoEq ponto) {
        return repository.save(ponto);
    }

    @GetMapping
    public List<pontoEq> listarTodos() {
        return repository.findAll();
    }
}
