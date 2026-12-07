package com.prueba.ecomerce.UnitMeasurement.Application.Controller;

import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementRequest;
import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementResponse;
import com.prueba.ecomerce.UnitMeasurement.Application.Service.UnitMeasurementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/unit")
@RequiredArgsConstructor
public class UnitMeasurementController {
    private final UnitMeasurementService unitMeasurementService;

    @PostMapping("/create")
    public UnitMeasurementResponse create(@RequestBody UnitMeasurementRequest request){
        return unitMeasurementService.create(request);
    }

    @PutMapping("/update/{id}")
    public UnitMeasurementResponse update (@RequestBody UnitMeasurementRequest request, @PathVariable Long id){
        return unitMeasurementService.update(request, id);
    }

    @GetMapping("/get-all")
    public List<UnitMeasurementResponse> getAll(){
        return unitMeasurementService.getAll();
    }

    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id){
        unitMeasurementService.delete(id);
    }
}
