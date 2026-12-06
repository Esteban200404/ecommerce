package com.prueba.ecomerce.Warehouse.Application.Service;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseRequest;
import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseResponse;
import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import com.prueba.ecomerce.Warehouse.Domain.Mapping.WarehouseMapper;
import com.prueba.ecomerce.Warehouse.Domain.Repository.WarehouseRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WarehouseService {

    private final WarehouseMapper warehouseMapper;

    private final WarehouseRepository warehouseRepository;

    public WarehouseResponse create(WarehouseRequest request) {
        Warehouse toSave = warehouseMapper.toEntity(request);
        Warehouse saved = warehouseRepository.save(toSave);
        return warehouseMapper.toResponse(saved);
    }

    @Transactional
    public WarehouseResponse update(WarehouseRequest request, Long id) {
        Warehouse toUpdate = getById(id);
        warehouseMapper.update(toUpdate, request);
        return warehouseMapper.toResponse(toUpdate);
    }

    public List<WarehouseResponse> getAll() {
        List<Warehouse> warehouses = warehouseRepository.findAll();
        return warehouseMapper.toResponses(warehouses);
    }

    public void delete(Long id) {
        try {
            warehouseRepository.deleteById(id);
        } catch (Exception e) {
            throw new CustomException(e.getMessage());
        }
    }

    private Warehouse getById(Long id) {
        return warehouseRepository.findById(id).orElseThrow(
                () -> new CustomException("Warehouse not found")
        );
    }

}
