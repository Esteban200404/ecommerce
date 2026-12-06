package com.prueba.ecomerce.Type.Application.Service;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Type.Application.DTO.TypeRequest;
import com.prueba.ecomerce.Type.Application.DTO.TypeResponse;
import com.prueba.ecomerce.Type.Domain.Entity.Type;
import com.prueba.ecomerce.Type.Domain.Mapping.TypeMapper;
import com.prueba.ecomerce.Type.Domain.Repository.TypeRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TypeService {

    private final TypeMapper typeMapper;

    private final TypeRepository typeRepository;

    public TypeResponse create(TypeRequest request) {
        Type toSave = typeMapper.toEntity(request);
        Type saved = typeRepository.save(toSave);
        return typeMapper.toResponse(saved);
    }

    @Transactional
    public TypeResponse update(TypeRequest request, Long id) {
        Type toUpdate = getById(id);
        typeMapper.update(toUpdate, request);
        return typeMapper.toResponse(toUpdate);
    }

    public List<TypeResponse> getAll() {
        List<Type> types = typeRepository.findAll();
        return typeMapper.toResponses(types);
    }

    public void delete(Long id) {
        try {
            typeRepository.deleteById(id);
        } catch (Exception e) {
            throw new CustomException(e.getMessage());
        }
    }

    private Type getById(Long id) {
        return typeRepository.findById(id).orElseThrow(
                () -> new CustomException("Type not found")
        );
    }

}
