package exemplo.springboot.demo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import exemplo.springboot.demo.models.pontoEq;

public interface PontoEqRepository extends JpaRepository<pontoEq, Long> {
}
