package com.perfulandia.api.service;

import com.perfulandia.api.model.Perfume;
import com.perfulandia.api.repository.PerfumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PerfumeService {

    @Autowired
    private PerfumeRepository perfumeRepository;

    // Listar todos
    public List<Perfume> getPerfumes() {
        return perfumeRepository.findAll();
    }

    // Buscar por id (Optional = puede venir vacío si no existe)
    public Optional<Perfume> getPerfumeId(Long id) {
        return perfumeRepository.findById(id);
    }

    // Crear
    public Perfume savePerfume(Perfume perfume) {
        perfume.setId(null);   // el id lo genera la base de datos
        return perfumeRepository.save(perfume);
    }

    // Actualizar: devuelve vacío si el perfume no existe
    public Optional<Perfume> updatePerfume(Long id, Perfume datos) {
        return perfumeRepository.findById(id).map(p -> {
            p.setNombre(datos.getNombre());
            p.setMarca(datos.getMarca());
            p.setPrecio(datos.getPrecio());
            p.setPrecioOriginal(datos.getPrecioOriginal());
            p.setImagen(datos.getImagen());
            p.setEnOferta(datos.getEnOferta());
            return perfumeRepository.save(p);
        });
    }

    // Eliminar: devuelve false si no existía
    public boolean deletePerfume(Long id) {
        if (!perfumeRepository.existsById(id)) {
            return false;
        }
        perfumeRepository.deleteById(id);
        return true;
    }
}
