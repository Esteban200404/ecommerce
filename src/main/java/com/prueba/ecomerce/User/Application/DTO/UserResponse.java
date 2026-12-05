package com.prueba.ecomerce.User.Application.DTO;

import com.prueba.ecomerce.User.Domain.Entity.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
    private Long id;

    private String name;

    private String email;

    private Boolean active;

    private Role role;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
