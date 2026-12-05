package com.prueba.ecomerce.User;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class UserService {
    private UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new RuntimeException("Usuarion no encontado con id: " + id));
    }

    public User createUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("El correo ya esta registrado");
        }
        return userRepository.save(user);
    }

    public User updateUser(Long id, User userData) {
        User existingUser = getUserById(id);
        if (!existingUser.getEmail().equalsIgnoreCase(userData.getEmail())
                && userRepository.existsByEmail(userData.getEmail())) {
            throw new RuntimeException("El correo electronico ya está registrado");
        }
        existingUser.setName(userData.getName());
        existingUser.setEmail(userData.getEmail());

        if (userData.getPassword() != null &&
                !userData.getPassword().isBlank()
        ) {
            existingUser.setPassword(userData.getPassword());
        }
        existingUser.setActive(userData.getActive());
        return userRepository.save(existingUser);
    }

    public void userDelete(Long id){
        User user = getUserById(id);
        userRepository.delete(user);
    }

}
