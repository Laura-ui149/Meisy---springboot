package exemplo.springboot.demo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import exemplo.springboot.demo.models.custoFixo;

public interface CustoFixoRepository extends JpaRepository<custoFixo, Long> {
}