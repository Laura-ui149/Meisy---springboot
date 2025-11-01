package exemplo.springboot.demo.repositories;

import exemplo.springboot.demo.models.Pagamento;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PagamentoRepository extends JpaRepository<Pagamento, Long> {}
