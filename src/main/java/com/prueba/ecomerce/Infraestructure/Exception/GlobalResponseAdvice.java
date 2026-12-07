package com.prueba.ecomerce.Infraestructure.Exception;

import com.prueba.ecomerce.Infraestructure.DTO.GlobalResponse;
import org.springframework.core.MethodParameter;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice(basePackages = "com.prueba.ecomerce")
public class GlobalResponseAdvice implements ResponseBodyAdvice<Object> {

    @Override
    public boolean supports(
            MethodParameter returnType,
            Class<? extends HttpMessageConverter<?>> converterType) {
        return true;
    }

    @Override
    public Object beforeBodyWrite(
            Object body,
            MethodParameter returnType,
            MediaType selectedContentType,
            Class<? extends HttpMessageConverter<?>> selectedConverterType,
            ServerHttpRequest request,
            ServerHttpResponse response) {

        String path = request.getURI().getPath();
        if (path != null && (path.contains("/v3/api-docs") || path.contains("/swagger-ui"))) {
            return body;
        }

        if (body instanceof GlobalResponse<?> || body instanceof byte[]) {
            return body;
        }

        return GlobalResponse.builder()
                .timestamp(LocalDateTime.now())
                .code(HttpStatus.OK.value())
                .message("Operación exitosa")
                .content(body)
                .build();
    }
}
