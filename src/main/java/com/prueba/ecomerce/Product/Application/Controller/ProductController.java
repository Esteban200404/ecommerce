package com.prueba.ecomerce.Product.Application.Controller;

import com.prueba.ecomerce.Category.Application.DTO.CategoryRequest;
import com.prueba.ecomerce.Category.Application.DTO.CategoryResponse;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Application.Service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/product")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;

    @PostMapping("/create")
    public ProductResponse create(@RequestBody ProductRequest request){
        return  productService.create(request);
    }

    @PutMapping("/update/{id}")
    public ProductResponse update(@RequestBody ProductRequest request, @PathVariable Long id){
        return productService.update(request, id);
    }

    @GetMapping("/get-all")
    public List<ProductResponse> getAll(){
        return productService.getAll();
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id){
        productService.delete(id);
    }
}
