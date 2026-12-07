package com.prueba.ecomerce.Category.Application.Controller;

import com.prueba.ecomerce.Category.Application.DTO.CategoryRequest;
import com.prueba.ecomerce.Category.Application.DTO.CategoryResponse;
import com.prueba.ecomerce.Category.Application.Service.CategoryService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categories")
@RequiredArgsConstructor
@Tag(name = "Categories", description = "Gestión de categorías del catálogo")
public class CategoryController {
    private final CategoryService categoryService;

    @PostMapping("/create")
    public CategoryResponse create(@RequestBody CategoryRequest request){
        return  categoryService.create(request);
    }

    @PutMapping("/update/{id}")
    public CategoryResponse update(@RequestBody CategoryRequest request, @PathVariable Long id){
        return categoryService.update(request, id);
    }

    @GetMapping("/get-all")
    public List<CategoryResponse> getAll(){
        return categoryService.getAll();
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id){
        categoryService.delete(id);
    }
}
