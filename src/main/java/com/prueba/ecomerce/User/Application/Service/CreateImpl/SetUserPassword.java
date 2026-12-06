package com.prueba.ecomerce.User.Application.Service.CreateImpl;

import com.prueba.ecomerce.User.Application.DTO.UserRequest;
import com.prueba.ecomerce.User.Domain.Entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SetUserPassword implements UserCreate {

    private final PasswordEncoder passwordEncoder;

    @Override
    public void setData(User entity, UserRequest request) {
        if(request.password().isEmpty()) return;
        String hashPassword = passwordEncoder.encode(request.password());
        entity.setPassword(hashPassword);
    }
}
