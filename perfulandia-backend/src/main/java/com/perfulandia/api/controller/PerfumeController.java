package com.perfulandia.api.controller;

import com.perfulandia.api.model.Perfume;
import com.perfulandia.api.repository.PerfumeRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/perfumes")
public class PerfumeController {

    private final PerfumeRepository repository;

    public PerfumeController(PerfumeRepository repository) {
        this.repository = repository;
    }

    // READ - todos
    @GetMapping
    public List<Perfume> listar() {
        return repository.findAll();
    }

    // READ - por id
    @GetMapping("/{id}")
    public ResponseEntity<Perfume> obtener(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Perfume> crear(@Valid @RequestBody Perfume perfume) {
        perfume.setId(null);
        return ResponseEntity.status(201).body(repository.save(perfume));
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Perfume> actualizar(@PathVariable Long id, @Valid @RequestBody Perfume datos) {
        return repository.findById(id)
                .map(p -> {
                    p.setNombre(datos.getNombre());
                    p.setMarca(datos.getMarca());
                    p.setPrecio(datos.getPrecio());
                    p.setPrecioOriginal(datos.getPrecioOriginal());
                    p.setImagen(datos.getImagen());
                    p.setEnOferta(datos.getEnOferta());
                    return ResponseEntity.ok(repository.save(p));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
