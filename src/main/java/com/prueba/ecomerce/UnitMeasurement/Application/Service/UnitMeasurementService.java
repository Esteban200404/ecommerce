package com.prueba.ecomerce.UnitMeasurement.Application.Service;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementRequest;
import com.prueba.ecomerce.UnitMeasurement.Application.DTO.UnitMeasurementResponse;
import com.prueba.ecomerce.UnitMeasurement.Domain.Entity.UnitMeasurement;
import com.prueba.ecomerce.UnitMeasurement.Domain.Mapping.UnitMeasurementMapper;
import com.prueba.ecomerce.UnitMeasurement.Domain.Repository.UnitMeasurementRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UnitMeasurementService {

    private final UnitMeasurementMapper unitMeasurementMapper;

    private final UnitMeasurementRepository unitMeasurementRepository;

    public UnitMeasurementResponse create(UnitMeasurementRequest request){
        UnitMeasurement toSave = unitMeasurementMapper.toEntity(request);
        UnitMeasurement saved = unitMeasurementRepository.save(toSave);
        return unitMeasurementMapper.toResponse(saved);
    }

    @Transactional
    public UnitMeasurementResponse update(UnitMeasurementRequest request, Long id){
        UnitMeasurement toUpdate = getById(id);
        unitMeasurementMapper.update(toUpdate, request);
        return  unitMeasurementMapper.toResponse(toUpdate);
    }

    public List<UnitMeasurementResponse> getAll(){
        List<UnitMeasurement> unitMeasurements = unitMeasurementRepository.findAll();
        return  unitMeasurementMapper.toResponses(unitMeasurements);
    }

    public void delete(long id){
        try {
            unitMeasurementRepository.deleteById(id);
        }catch (Exception e){
            throw new CustomException(e.getMessage());
        }
    }
    private UnitMeasurement getById(Long id){
        return unitMeasurementRepository.findById(id).orElseThrow(
                () -> new CustomException("Unit not fount")
        );
    }

}

