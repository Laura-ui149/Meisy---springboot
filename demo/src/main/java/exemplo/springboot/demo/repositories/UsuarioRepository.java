package exemplo.springboot.demo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import exemplo.springboot.demo.models.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
}