package com.prueba.ecomerce.Product.Application.Service.CreateImpl;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Product.Application.DTO.ProductRequest;
import com.prueba.ecomerce.Product.Domain.Entity.ProductWarehouse;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import com.prueba.ecomerce.Warehouse.Domain.Repository.WarehouseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
@Order(0)
public class ProductWarehouseImpl implements ProductCreateMap {

    private final WarehouseRepository warehouseRepository;


    @Override
    public void setData(Products entity, ProductRequest request, Boolean isUpdate) {

        if (request.productWarehouseRequests() == null) {
            return;
        }

        // Obtener IDs de almacenes enviados
        List<Long> warehouseIds = request.productWarehouseRequests()
                .stream()
                .map(ProductRequest.ProductWarehouseRequest::warehouseId)
                .distinct()
                .toList();

        // Consultar almacenes
        List<Warehouse> warehouses = warehouseRepository.findAllById(warehouseIds);

        // Convertir a Map
        Map<Long, Warehouse> warehouseMap = warehouses.stream()
                .collect(Collectors.toMap(
                        Warehouse::getId,
                        Function.identity()
                ));

        // Validar existencia de todos los almacenes
        if (warehouseMap.size() != warehouseIds.size()) {
            throw new CustomException("Uno o varios almacenes no existen");
        }

        // Eliminar relaciones que ya no vienen en el request
        entity.getProductWarehouses().removeIf(
                pw -> !warehouseIds.contains(pw.getWarehouse().getId())
        );

        // Crear o actualizar relaciones
        for (ProductRequest.ProductWarehouseRequest item :
                request.productWarehouseRequests()) {

            // Buscar relación existente
            ProductWarehouse productWarehouse = entity.getProductWarehouses()
                    .stream()
                    .filter(pw -> pw.getWarehouse().getId()
                            .equals(item.warehouseId()))
                    .findFirst()
                    .orElse(null);

            if (productWarehouse == null) {

                // Crear nueva relación
                productWarehouse = new ProductWarehouse();

                productWarehouse.setWarehouse(
                        warehouseMap.get(item.warehouseId())
                );

                productWarehouse.setCurrentStock(item.currentStock());
                productWarehouse.setCommitedStock(item.commitedStock());

                entity.addProductWarehouse(productWarehouse);

            } else {

                // Actualizar relación existente
                productWarehouse.setCurrentStock(item.currentStock());
                productWarehouse.setCommitedStock(item.commitedStock());
            }
        }
    }
}
