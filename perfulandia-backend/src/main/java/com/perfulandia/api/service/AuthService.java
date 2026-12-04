package com.perfulandia.api.service;

import com.perfulandia.api.dto.LoginRequest;
import com.perfulandia.api.dto.LoginResponse;
import com.perfulandia.api.exception.CredencialesInvalidasException;
import com.perfulandia.api.model.Usuario;
import com.perfulandia.api.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor   // Lombok: crea el constructor con los atributos final (inyección de dependencias)
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.auth.horas-sesion:8}")
    private int horasSesion;

    // 1. Busca el usuario por email
    // 2. Compara la contraseña con el hash BCrypt guardado
    // 3. Genera un token aleatorio (UUID), lo guarda con su vencimiento y lo devuelve
    public LoginResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(CredencialesInvalidasException::new);

        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            throw new CredencialesInvalidasException();
        }

        usuario.setToken(UUID.randomUUID().toString());
        usuario.setTokenExpira(LocalDateTime.now().plusHours(horasSesion));
        usuarioRepository.save(usuario);

        return LoginResponse.desde(usuario);
    }

    // Devuelve el usuario dueño del token solo si el token existe y no ha vencido
    public Optional<Usuario> validarToken(String token) {
        if (token == null || token.isBlank()) {
            return Optional.empty();
        }
        return usuarioRepository.findByToken(token)
                .filter(u -> u.getTokenExpira() != null && u.getTokenExpira().isAfter(LocalDateTime.now()));
    }

    // Cerrar sesión = borrar el token: desde ahora ese token ya no sirve
    public void logout(Usuario usuario) {
        usuario.setToken(null);
        usuario.setTokenExpira(null);
        usuarioRepository.save(usuario);
    }
}
