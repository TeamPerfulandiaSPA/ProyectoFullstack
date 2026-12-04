package com.perfulandia.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

// Mismos campos que src/data/productos.js del frontend
@Entity
@Table(name = "perfumes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Perfume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    @Column(nullable = false, length = 150)
    private String nombre;

    @NotBlank(message = "La marca es obligatoria")
    @Column(nullable = false, length = 80)
    private String marca;

    @NotNull(message = "El precio es obligatorio")
    @Min(value = 0, message = "El precio no puede ser negativo")
    @Column(nullable = false)
    private Integer precio;

    @Column(name = "precio_original")
    private Integer precioOriginal;   // solo si está en oferta

    @Column(length = 255)
    private String imagen;            // ej: /img/producto1.png

    @Column(name = "en_oferta", nullable = false)
    @Builder.Default
    private Boolean enOferta = false;
}
