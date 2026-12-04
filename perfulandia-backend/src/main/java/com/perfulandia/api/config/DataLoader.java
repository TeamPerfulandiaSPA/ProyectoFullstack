package com.perfulandia.api.config;

import com.perfulandia.api.model.Perfume;
import com.perfulandia.api.model.Usuario;
import com.perfulandia.api.model.enums.Rol;
import com.perfulandia.api.repository.PerfumeRepository;
import com.perfulandia.api.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

// Carga datos de prueba solo si las tablas están vacías (no duplica al reiniciar)
@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner cargarDatos(PerfumeRepository perfumes, UsuarioRepository usuarios, PasswordEncoder encoder) {
        return args -> {
            if (usuarios.count() == 0) {
                usuarios.save(Usuario.builder()
                        .nombre("Admin Perfulandia")
                        .email("admin@perfulandia.cl")
                        .password(encoder.encode("Admin123!"))   // se guarda el hash, no el texto
                        .rol(Rol.ADMIN)
                        .build());
                usuarios.save(Usuario.builder()
                        .nombre("Cliente Perfulandia")
                        .email("cliente@perfulandia.cl")
                        .password(encoder.encode("Cliente123!"))
                        .rol(Rol.CLIENTE)
                        .build());
            }

            if (perfumes.count() == 0) {
                perfumes.save(Perfume.builder().nombre("Perfume La Vie Est Belle EDP 100 ml Lancôme").marca("Lancôme")
                        .precio(84990).precioOriginal(99990).imagen("/img/producto1.png").enOferta(true).build());
                perfumes.save(Perfume.builder().nombre("Xerjoff Erba Gold EDP 50ml").marca("Xerjoff")
                        .precio(189990).imagen("/img/producto2.png").enOferta(false).build());
                perfumes.save(Perfume.builder().nombre("Dior Paradise 100ml").marca("Dior")
                        .precio(380000).imagen("/img/producto3.png").enOferta(false).build());
                perfumes.save(Perfume.builder().nombre("Cloud Eau de Parfum 100 ml – Ariana Grande").marca("Ariana Grande")
                        .precio(59000).precioOriginal(69000).imagen("/img/producto4.webp").enOferta(true).build());
                perfumes.save(Perfume.builder().nombre("Perfume Giorgio Armani Si Passione Mujer Edp 100 Ml").marca("Giorgio Armani")
                        .precio(162990).imagen("/img/producto5.jpg").enOferta(false).build());
                perfumes.save(Perfume.builder().nombre("Creed Himalaya Edp 100ml Hombre").marca("Creed")
                        .precio(485990).imagen("/img/producto6.webp").enOferta(false).build());
            }
        };
    }
}
