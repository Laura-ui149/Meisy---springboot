package exemplo.springboot.demo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import exemplo.springboot.demo.models.Produto;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}
