package com.perfulandia.api.controller;

import com.perfulandia.api.dto.LoginRequest;
import com.perfulandia.api.dto.LoginResponse;
import com.perfulandia.api.model.Usuario;
import com.perfulandia.api.security.AuthInterceptor;
import com.perfulandia.api.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // POST /api/auth/login  (público)
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    // GET /api/auth/me  (requiere token): devuelve quién está conectado
    @GetMapping("/me")
    public ResponseEntity<Map<String, String>> me(@RequestAttribute(AuthInterceptor.USUARIO_ACTUAL) Usuario usuario) {
        return ResponseEntity.ok(Map.of(
                "nombre", usuario.getNombre(),
                "email", usuario.getEmail(),
                "rol", usuario.getRol().name()
        ));
    }

    // POST /api/auth/logout  (requiere token): invalida el token en la base de datos
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@RequestAttribute(AuthInterceptor.USUARIO_ACTUAL) Usuario usuario) {
        authService.logout(usuario);
        return ResponseEntity.noContent().build();
    }
}
