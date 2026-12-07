package com.prueba.ecomerce.Category;

import com.prueba.ecomerce.Category.Application.DTO.CategoryRequest;
import com.prueba.ecomerce.Category.Application.DTO.CategoryResponse;
import com.prueba.ecomerce.Category.Application.Service.CategoryService;
import com.prueba.ecomerce.Category.Domain.Entity.Category;
import com.prueba.ecomerce.Category.Domain.Mapping.CategoryMapper;
import com.prueba.ecomerce.Category.Domain.Repository.CategoryRepository;
import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryServiceTest {

    @Mock
    private CategoryMapper categoryMapper;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private CategoryService categoryService;

    @Test
    void createShouldSaveAndReturnResponse() {
        CategoryRequest request = new CategoryRequest("Electrónica", "Dispositivos", true);
        Category entity = new Category();
        entity.setId(1L);
        entity.setName("Electrónica");
        CategoryResponse response = new CategoryResponse(1L, "Electrónica", "Dispositivos", null, null, true);

        when(categoryMapper.toEntity(request)).thenReturn(entity);
        when(categoryRepository.save(entity)).thenReturn(entity);
        when(categoryMapper.toResponse(entity)).thenReturn(response);

        CategoryResponse result = categoryService.create(request);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getName()).isEqualTo("Electrónica");
        verify(categoryRepository).save(entity);
    }

    @Test
    void updateShouldThrowCustomExceptionWhenCategoryNotFound() {
        CategoryRequest request = new CategoryRequest("Hogar", "Decoración", true);
        when(categoryRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> categoryService.update(request, 99L))
                .isInstanceOf(CustomException.class)
                .hasMessage("Category not found");
    }

    @Test
    void getAllShouldReturnMappedList() {
        Category c = new Category();
        c.setId(1L);
        CategoryResponse r = new CategoryResponse(1L, "Hogar", "Desc", null, null, true);

        when(categoryRepository.findAll()).thenReturn(List.of(c));
        when(categoryMapper.toResponses(List.of(c))).thenReturn(List.of(r));

        List<CategoryResponse> result = categoryService.getAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getName()).isEqualTo("Hogar");
    }

    @Test
    void deleteShouldWrapExceptionsInCustomException() {
        doThrow(new RuntimeException("FK constraint")).when(categoryRepository).deleteById(1L);

        assertThatThrownBy(() -> categoryService.delete(1L))
                .isInstanceOf(CustomException.class)
                .hasMessage("FK constraint");
    }
}
