package com.prueba.ecomerce.Infraestructure.DTO;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class GlobalResponse<T> {

    private LocalDateTime timestamp;
    private int code;
    private String message;
    private T content;
}
