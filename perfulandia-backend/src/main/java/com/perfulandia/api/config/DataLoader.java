package com.perfulandia.api.config;

import com.perfulandia.api.model.Perfume;
import com.perfulandia.api.repository.PerfumeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner cargarDatos(PerfumeRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Perfume("Perfume La Vie Est Belle EDP 100 ml Lancôme", "Lancôme", 84990, 99990, "/img/producto1.png", true));
                repo.save(new Perfume("Xerjoff Erba Gold EDP 50ml", "Xerjoff", 189990, null, "/img/producto2.png", false));
                repo.save(new Perfume("Dior Paradise 100ml", "Dior", 380000, null, "/img/producto3.png", false));
                repo.save(new Perfume("Cloud Eau de Parfum 100 ml – Ariana Grande", "Ariana Grande", 59000, 69000, "/img/producto4.webp", true));
                repo.save(new Perfume("Perfume Giorgio Armani Si Passione Mujer Edp 100 Ml", "Giorgio Armani", 162990, null, "/img/producto5.jpg", false));
                repo.save(new Perfume("Creed Himalaya Edp 100ml Hombre", "Creed", 485990, null, "/img/producto6.webp", false));
            }
        };
    }
}
