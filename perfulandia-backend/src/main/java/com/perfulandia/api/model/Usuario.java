package com.perfulandia.api.model;

import com.perfulandia.api.model.enums.Rol;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "usuarios")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    // Nunca se guarda la contraseña real: solo su hash BCrypt
    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)   // se guarda como texto: "ADMIN" o "CLIENTE"
    @Column(nullable = false, length = 20)
    private Rol rol;

    // Token de sesión: se genera al hacer login y se borra al cerrar sesión
    @Column(unique = true, length = 36)
    private String token;

    @Column(name = "token_expira")
    private LocalDateTime tokenExpira;
}
