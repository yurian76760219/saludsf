package pe.saludsf.saludsf.service;

import org.springframework.stereotype.Service;
import pe.saludsf.saludsf.model.Usuario;
import pe.saludsf.saludsf.repository.UsuarioRepository;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public List<Usuario> listar() {
        return usuarioRepository.findAllByOrderByIdDesc();
    }

    public Usuario crear(Usuario usuario) {
        validarUsuario(usuario);

        if (usuarioRepository.existsByEmail(usuario.getEmail())) {
            throw new IllegalArgumentException("Ya existe un usuario con ese correo.");
        }

        if (usuario.getUltimo() == null || usuario.getUltimo().isBlank()) {
            usuario.setUltimo("Nunca");
        }

        if (usuario.getEstado() == null || usuario.getEstado().isBlank()) {
            usuario.setEstado("Activo");
        }

        return usuarioRepository.save(usuario);
    }

    public Usuario actualizar(Long id, Usuario datos) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("El usuario no existe."));

        if (!usuario.getEmail().equalsIgnoreCase(datos.getEmail())
                && usuarioRepository.existsByEmail(datos.getEmail())) {
            throw new IllegalArgumentException("Ya existe otro usuario con ese correo.");
        }

        usuario.setNombre(datos.getNombre());
        usuario.setEmail(datos.getEmail());
        usuario.setRol(datos.getRol());
        usuario.setUltimo(datos.getUltimo());
        usuario.setEstado(datos.getEstado());

        validarUsuario(usuario);

        return usuarioRepository.save(usuario);
    }

    public Usuario cambiarEstado(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("El usuario no existe."));

        if ("Activo".equalsIgnoreCase(usuario.getEstado())) {
            usuario.setEstado("Inactivo");
        } else {
            usuario.setEstado("Activo");
        }

        return usuarioRepository.save(usuario);
    }

    public void eliminar(Long id) {
        if (!usuarioRepository.existsById(id)) {
            throw new IllegalArgumentException("El usuario no existe.");
        }

        usuarioRepository.deleteById(id);
    }

    private void validarUsuario(Usuario usuario) {
        if (usuario.getNombre() == null || usuario.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre es obligatorio.");
        }

        if (usuario.getEmail() == null || usuario.getEmail().isBlank()) {
            throw new IllegalArgumentException("El correo es obligatorio.");
        }

        if (usuario.getRol() == null || usuario.getRol().isBlank()) {
            throw new IllegalArgumentException("El rol es obligatorio.");
        }
    }
}