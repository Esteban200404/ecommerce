package com.prueba.ecomerce.User.Domain.Mapping;

import com.prueba.ecomerce.User.Application.DTO.UserRequest;
import com.prueba.ecomerce.User.Application.DTO.UserResponse;
import com.prueba.ecomerce.User.Domain.Entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface UserMapper {

    @Mapping(target = "password", ignore = true)
    //pasar a entitdad
    User toEntity(UserRequest request);

    //actualizar
    void update(@MappingTarget User entity, UserRequest request);

    //pasar de entidad a respuesta
    UserResponse toResponse(User entity);

    List<UserResponse> toResponses(List<User> entities);

}
