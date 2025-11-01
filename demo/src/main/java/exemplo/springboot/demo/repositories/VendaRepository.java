package exemplo.springboot.demo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import exemplo.springboot.demo.models.Venda;

public interface VendaRepository extends JpaRepository<Venda, Long> {
}
