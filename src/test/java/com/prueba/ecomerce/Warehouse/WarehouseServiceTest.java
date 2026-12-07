package com.prueba.ecomerce.Warehouse;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseRequest;
import com.prueba.ecomerce.Warehouse.Application.DTO.WarehouseResponse;
import com.prueba.ecomerce.Warehouse.Application.Service.WarehouseService;
import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import com.prueba.ecomerce.Warehouse.Domain.Mapping.WarehouseMapper;
import com.prueba.ecomerce.Warehouse.Domain.Repository.WarehouseRepository;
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
class WarehouseServiceTest {

    @Mock
    private WarehouseMapper warehouseMapper;

    @Mock
    private WarehouseRepository warehouseRepository;

    @InjectMocks
    private WarehouseService warehouseService;

    @Test
    void createShouldPersistWarehouse() {
        WarehouseRequest request = new WarehouseRequest("Bodega Central", "Principal", "Zona Franca", true);
        Warehouse entity = new Warehouse();
        entity.setId(1L);
        WarehouseResponse response = new WarehouseResponse(1L, "Bodega Central", "Principal", "Zona Franca", null, null, true);

        when(warehouseMapper.toEntity(request)).thenReturn(entity);
        when(warehouseRepository.save(entity)).thenReturn(entity);
        when(warehouseMapper.toResponse(entity)).thenReturn(response);

        WarehouseResponse result = warehouseService.create(request);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getLocation()).isEqualTo("Zona Franca");
    }

    @Test
    void updateShouldThrowWhenNotFound() {
        WarehouseRequest request = new WarehouseRequest("Norte", "Desc", "Dir", true);
        when(warehouseRepository.findById(404L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> warehouseService.update(request, 404L))
                .isInstanceOf(CustomException.class)
                .hasMessage("Warehouse not found");
    }

    @Test
    void getAllShouldReturnAllWarehouses() {
        Warehouse w = new Warehouse();
        w.setId(1L);
        WarehouseResponse r = new WarehouseResponse(1L, "Sur", "Desc", "Dir", null, null, true);

        when(warehouseRepository.findAll()).thenReturn(List.of(w));
        when(warehouseMapper.toResponses(List.of(w))).thenReturn(List.of(r));

        assertThat(warehouseService.getAll()).hasSize(1);
    }
}
