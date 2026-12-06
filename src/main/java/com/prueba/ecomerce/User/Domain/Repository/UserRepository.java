package com.prueba.ecomerce.User.Domain.Repository;

import com.prueba.ecomerce.User.Domain.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long > {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}
