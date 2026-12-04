package com.perfulandia.api.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

// Formato común para todos los errores de la API
@Data
@AllArgsConstructor
public class ErrorResponse {

    private int status;
    private String message;
    private Map<String, String> errores;   // errores por campo (solo en validaciones)

    public ErrorResponse(int status, String message) {
        this(status, message, null);
    }
}
