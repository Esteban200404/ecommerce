package com.prueba.ecomerce.User.Application.Service.CreateImpl;

import com.prueba.ecomerce.User.Application.DTO.UserRequest;
import com.prueba.ecomerce.User.Domain.Entity.User;

public interface UserCreate {

    void setData(User entity, UserRequest request);
}
