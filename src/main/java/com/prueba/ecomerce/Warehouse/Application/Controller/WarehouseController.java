package com.prueba.ecomerce.Warehouse.Application.Controller;

import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseRequest;
import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseResponse;
import com.prueba.ecomerce.Warehouse.Application.Service.WarehouseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/warehouses")
@RequiredArgsConstructor
public class WarehouseController {
    private final WarehouseService warehouseService;

    @PostMapping("/create")
    public WarehouseResponse create(@RequestBody WarehouseRequest request) {
        return warehouseService.create(request);
    }

    @PutMapping("/update/{id}")
    public WarehouseResponse update(@RequestBody WarehouseRequest request, @PathVariable Long id) {
        return warehouseService.update(request, id);
    }

    @GetMapping("/get-all")
    public List<WarehouseResponse> getAll() {
        return warehouseService.getAll();
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id) {
        warehouseService.delete(id);
    }
}
