package com.perfulandia.api.dto;

import com.perfulandia.api.model.Usuario;
import lombok.AllArgsConstructor;
import lombok.Data;

// Lo que responde el backend al iniciar sesión.
// Es un DTO: nunca devolvemos la entidad Usuario (traería el hash de la contraseña)
@Data
@AllArgsConstructor
public class LoginResponse {

    private String token;
    private String nombre;
    private String email;
    private String rol;

    public static LoginResponse desde(Usuario usuario) {
        return new LoginResponse(
                usuario.getToken(),
                usuario.getNombre(),
                usuario.getEmail(),
                usuario.getRol().name()
        );
    }
}
