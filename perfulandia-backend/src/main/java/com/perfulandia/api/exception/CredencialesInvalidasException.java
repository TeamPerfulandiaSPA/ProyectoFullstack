package com.perfulandia.api.exception;

// Se lanza cuando el email no existe o la contraseña no coincide.
// El mensaje es el mismo en ambos casos para no revelar qué correos están registrados.
public class CredencialesInvalidasException extends RuntimeException {

    public CredencialesInvalidasException() {
        super("Correo o contraseña incorrectos");
    }
}
