package com.prueba.ecomerce.Auth;

import com.prueba.ecomerce.Auth.Application.DTO.LoginRequest;
import com.prueba.ecomerce.Auth.Application.DTO.LoginResponse;
import com.prueba.ecomerce.Auth.Application.Service.AuthenticationService;
import com.prueba.ecomerce.Auth.Application.Service.JwtService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthenticationServiceTest {

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthenticationService authenticationService;

    @Test
    void loginShouldReturnBearerToken() {
        LoginRequest request = new LoginRequest("admin@ecommerce.com", "Admin123*");
        UserDetails userDetails = new User("admin@ecommerce.com", "encoded", List.of());
        Authentication auth = mock(Authentication.class);

        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(auth);
        when(auth.getPrincipal()).thenReturn(userDetails);
        when(jwtService.generateToken(userDetails)).thenReturn("jwt-token-123");

        LoginResponse response = authenticationService.login(request);

        assertThat(response.accessToken()).isEqualTo("jwt-token-123");
        assertThat(response.tokenType()).isEqualTo("Bearer");
    }
}
