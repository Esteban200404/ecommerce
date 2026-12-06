package com.prueba.ecomerce.Category.Application.Service;


import com.prueba.ecomerce.Category.Application.DTO.CategoryRequest;
import com.prueba.ecomerce.Category.Application.DTO.CategoryResponse;
import com.prueba.ecomerce.Category.Domain.Entity.Category;
import com.prueba.ecomerce.Category.Domain.Mapping.CategoryMapper;
import com.prueba.ecomerce.Category.Domain.Repository.CategoryRepository;
import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryMapper categoryMapper;

    private final CategoryRepository categoryRepository;

    public CategoryResponse create(CategoryRequest request){
        Category toSave = categoryMapper.toEntity(request);
        Category saved = categoryRepository.save(toSave);
        return categoryMapper.toResponse(saved);
    }

    @Transactional
    public CategoryResponse update(CategoryRequest request, Long id){
        Category toUpdate = getById(id);
        categoryMapper.update(toUpdate, request);
        return  categoryMapper.toResponse(toUpdate);
    }

    public List<CategoryResponse> getAll(){
        List<Category> categories = categoryRepository.findAll();
        return categoryMapper.toResponses(categories);
    }

    public void delete(Long id){
        try {
            categoryRepository.deleteById(id);

        }catch (Exception e){
            throw  new CustomException(e.getMessage());
        }
    }


    private Category getById(Long id){
        return categoryRepository.findById(id).orElseThrow(
                () -> new CustomException("Category not found")
        );
    }


}
