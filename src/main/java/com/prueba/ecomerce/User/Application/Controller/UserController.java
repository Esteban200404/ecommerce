
package com.prueba.ecomerce.User.Application.Controller;

import com.prueba.ecomerce.User.Application.DTO.UserRequest;
import com.prueba.ecomerce.User.Application.DTO.UserResponse;
import com.prueba.ecomerce.User.Domain.Entity.User;
import com.prueba.ecomerce.User.Application.Service.UserService;
import jakarta.persistence.Id;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;


    @PostMapping("/create")
    public UserResponse create(@RequestBody UserRequest request){
        return userService.create(request);
    }

    @PutMapping("/update/{id}")
    public UserResponse update(@RequestBody UserRequest request, @PathVariable Long id){
        return userService.update(request,id);
    }

    @GetMapping("/get-all")
    public List<UserResponse> getAll(){
        return userService.getAll();
    }
    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id){
        userService.delete(id);
    }

}
