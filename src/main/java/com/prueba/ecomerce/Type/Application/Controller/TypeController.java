package com.prueba.ecomerce.Type.Application.Controller;

import com.prueba.ecomerce.Type.Application.DTO.TypeRequest;
import com.prueba.ecomerce.Type.Application.DTO.TypeResponse;
import com.prueba.ecomerce.Type.Application.Service.TypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/types")
@RequiredArgsConstructor
public class TypeController {
    private final TypeService typeService;

    @PostMapping("/create")
    public TypeResponse create(@RequestBody TypeRequest request) {
        return typeService.create(request);
    }

    @PutMapping("/update/{id}")
    public TypeResponse update(@RequestBody TypeRequest request, @PathVariable Long id) {
        return typeService.update(request, id);
    }

    @GetMapping("/get-all")
    public List<TypeResponse> getAll() {
        return typeService.getAll();
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id) {
        typeService.delete(id);
    }
}
