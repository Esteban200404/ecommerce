package com.prueba.ecomerce.Movement.Application.Service;

import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.Service.CreateImpl.MovementCreateMap;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MovementService {

    private final MovementRepository movementRepository;

    private final List<MovementCreateMap> movementCreateMaps;


    public MovementResponse create(List <MovementRequest> request){
        List<Movement> entities = new ArrayList<>();
        MovementResponse response = new  MovementResponse();
        setMovementCreateMaps(request,entities,response);
        movementRepository.saveAll(entities);
        return response;
    }

    public MovementResponse getByReference(UUID reference){
        List<Movement> entities = movementRepository.findAllByReference(reference);
        MovementResponse response = new  MovementResponse();
        setMovementCreateMaps(List.of(),entities,response);
        return response;
    }

    private void setMovementCreateMaps(List<MovementRequest> requests, List<Movement> entities, MovementResponse response){
        movementCreateMaps.forEach(
                movementCreateMap -> movementCreateMap.setData(requests,response,entities)
        );
    }

}
