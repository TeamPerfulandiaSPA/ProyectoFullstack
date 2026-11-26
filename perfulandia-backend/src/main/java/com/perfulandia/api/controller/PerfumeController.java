package com.perfulandia.api.controller;

import com.perfulandia.api.model.Perfume;
import com.perfulandia.api.service.PerfumeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/perfumes")
public class PerfumeController {

    // El controller ya no usa el repository directo: pasa por el Service
    @Autowired
    private PerfumeService perfumeService;

    // READ - todos
    @GetMapping
    public List<Perfume> listar() {
        return perfumeService.getPerfumes();
    }

    // READ - por id
    @GetMapping("/{id}")
    public ResponseEntity<Perfume> obtener(@PathVariable Long id) {
        return perfumeService.getPerfumeId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Perfume> crear(@Valid @RequestBody Perfume perfume) {
        return ResponseEntity.status(201).body(perfumeService.savePerfume(perfume));
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Perfume> actualizar(@PathVariable Long id, @Valid @RequestBody Perfume datos) {
        return perfumeService.updatePerfume(id, datos)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (perfumeService.deletePerfume(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
