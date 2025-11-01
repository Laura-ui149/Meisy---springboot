package exemplo.springboot.demo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import exemplo.springboot.demo.models.Venda;
import exemplo.springboot.demo.repositories.VendaRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/venda")
public class VendaController {

    @Autowired
    private VendaRepository repository;

    @PostMapping
    public Venda salvarVenda(@RequestBody Venda venda) {
        System.out.println(">> Venda recebida: produto = " + venda.getProduto().getNome() + ", valor = " + venda.getValor());
        return repository.save(venda);
    }

    @GetMapping
    public List<Venda> listarVendas() {
        return repository.findAll();
    }

   @PutMapping("/{id}/delete")
public ResponseEntity<?> marcarVendaComoExcluida(@PathVariable Long id) {
    return repository.findById(id).map(venda -> {
        LocalDateTime agora = LocalDateTime.now();
        venda.setDtDelete(agora);
        repository.save(venda); 
        return ResponseEntity.ok("Venda marcada como excluída em: " + agora);
    }).orElse(ResponseEntity.notFound().build());
}
}
