package com.prueba.ecomerce.Infraestructure.Exception;

public class CustomException extends RuntimeException {

    public CustomException(String message) {
        super(message);
    }
}