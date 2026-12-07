package com.prueba.ecomerce.Infraestructure.DTO;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "Envoltorio estándar de salida para todas las respuestas de la API")
public class GlobalResponse<T> {

    @Schema(description = "Fecha y hora de la respuesta")
    private LocalDateTime timestamp;

    @Schema(description = "Código HTTP de la operación", example = "200")
    private int code;

    @Schema(description = "Mensaje descriptivo del resultado", example = "Operación exitosa")
    private String message;

    @Schema(description = "Contenido útil (payload) de la respuesta")
    private T content;
}
