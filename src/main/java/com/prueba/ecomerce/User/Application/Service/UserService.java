package com.prueba.ecomerce.User.Application.Service;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.User.Application.DTO.UserRequest;
import com.prueba.ecomerce.User.Application.DTO.UserResponse;
import com.prueba.ecomerce.User.Application.Service.CreateImpl.UserCreate;
import com.prueba.ecomerce.User.Domain.Entity.User;
import com.prueba.ecomerce.User.Domain.Mapping.UserMapper;
import com.prueba.ecomerce.User.Domain.Repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
public class UserService {

    private final UserMapper userMapper;

    private final UserRepository userRepository;

    private final List<UserCreate> userCreates;

    public UserResponse create(UserRequest request){
        User toSave = userMapper.toEntity(request);
        setUserMapper(toSave,request);
        User saved = userRepository.save(toSave);
        return userMapper.toResponse(saved);
    }

    @Transactional
    public UserResponse update(UserRequest request, Long id){
        User toUpdate = getById(id);
        userMapper.update(toUpdate,request);
        setUserMapper(toUpdate,request);
        return userMapper.toResponse(toUpdate);
    }

    public List<UserResponse> getAll(){
        List<User> users = userRepository.findAll();
        return userMapper.toResponses(users);
    }

    public void delete(Long id){
        try {
            userRepository.deleteById(id);
        } catch (Exception e) {
            throw new CustomException(e.getMessage());
        }
    }


    private User getById(Long id){
        return userRepository.findById(id).orElseThrow(
                () -> new CustomException("User not found")
        );
    }

    private void setUserMapper(User entity, UserRequest request){
        userCreates.forEach(
                userCreate -> userCreate.setData(entity,request)
        );
    }


}
