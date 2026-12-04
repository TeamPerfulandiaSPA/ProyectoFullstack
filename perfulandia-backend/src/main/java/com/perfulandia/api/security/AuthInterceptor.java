package com.perfulandia.api.security;

import com.perfulandia.api.model.Usuario;
import com.perfulandia.api.model.enums.Rol;
import com.perfulandia.api.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;
import java.util.Optional;

/**
 * Control de acceso del backend. Corre ANTES de cada controller de /api/**.
 *
 * Reglas:
 *  - OPTIONS (preflight de CORS)          -> pasa siempre
 *  - POST /api/auth/login                 -> público
 *  - GET  /api/perfumes/**                -> público (el catálogo lo ve cualquiera)
 *  - POST/PUT/DELETE /api/perfumes/**     -> requiere sesión (401) y rol ADMIN (403)
 *  - cualquier otra ruta de /api          -> requiere sesión (401)
 */
@Component
@RequiredArgsConstructor
public class AuthInterceptor implements HandlerInterceptor {

    public static final String USUARIO_ACTUAL = "usuarioActual";

    private final AuthService authService;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws IOException {

        String metodo = request.getMethod();
        String ruta = request.getRequestURI();

        // 1. Rutas públicas
        if ("OPTIONS".equals(metodo)) return true;
        if (ruta.equals("/api/auth/login")) return true;
        if ("GET".equals(metodo) && ruta.startsWith("/api/perfumes")) return true;

        // 2. Leer el token del header  "Authorization: Bearer <token>"
        String header = request.getHeader("Authorization");
        String token = (header != null && header.startsWith("Bearer ")) ? header.substring(7) : null;

        // 3. Validar el token contra la base de datos
        Optional<Usuario> usuario = authService.validarToken(token);
        if (usuario.isEmpty()) {
            responderError(response, 401, "Debes iniciar sesión");
            return false;
        }

        // 4. Revisar el rol: modificar el catálogo es solo para ADMIN
        boolean modificaCatalogo = ruta.startsWith("/api/perfumes")
                && ("POST".equals(metodo) || "PUT".equals(metodo) || "DELETE".equals(metodo));
        if (modificaCatalogo && usuario.get().getRol() != Rol.ADMIN) {
            responderError(response, 403, "No tienes permisos para realizar esta acción");
            return false;
        }

        // 5. Dejamos el usuario disponible para el controller
        request.setAttribute(USUARIO_ACTUAL, usuario.get());
        return true;
    }

    private void responderError(HttpServletResponse response, int status, String mensaje) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write("{\"status\":" + status + ",\"message\":\"" + mensaje + "\"}");
    }
}
