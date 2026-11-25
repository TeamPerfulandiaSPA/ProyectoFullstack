package com.perfulandia.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "perfumes")
public class Perfume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;

    @NotBlank(message = "La marca es obligatoria")
    private String marca;

    @NotNull(message = "El precio es obligatorio")
    @Min(value = 0, message = "El precio no puede ser negativo")
    private Integer precio;

    private Integer precioOriginal;   // solo si está en oferta

    private String imagen;            // ej: /img/producto1.png

    private Boolean enOferta = false;

    public Perfume() {}

    public Perfume(String nombre, String marca, Integer precio, Integer precioOriginal, String imagen, Boolean enOferta) {
        this.nombre = nombre;
        this.marca = marca;
        this.precio = precio;
        this.precioOriginal = precioOriginal;
        this.imagen = imagen;
        this.enOferta = enOferta;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getMarca() { return marca; }
    public void setMarca(String marca) { this.marca = marca; }

    public Integer getPrecio() { return precio; }
    public void setPrecio(Integer precio) { this.precio = precio; }

    public Integer getPrecioOriginal() { return precioOriginal; }
    public void setPrecioOriginal(Integer precioOriginal) { this.precioOriginal = precioOriginal; }

    public String getImagen() { return imagen; }
    public void setImagen(String imagen) { this.imagen = imagen; }

    public Boolean getEnOferta() { return enOferta; }
    public void setEnOferta(Boolean enOferta) { this.enOferta = enOferta; }
}
