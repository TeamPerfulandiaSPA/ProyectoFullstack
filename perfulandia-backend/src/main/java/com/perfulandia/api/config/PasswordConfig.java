package com.perfulandia.api.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class PasswordConfig {

    // BCrypt: encripta las contraseñas con un hash irreversible (con salt aleatorio).
    // encode("Admin123!") -> "$2a$10$..."   y   matches("Admin123!", hash) -> true
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
