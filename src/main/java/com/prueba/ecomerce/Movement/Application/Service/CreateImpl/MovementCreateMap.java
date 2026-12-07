package com.prueba.ecomerce.Movement.Application.Service.CreateImpl;

import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;

import java.util.List;

public interface MovementCreateMap {

    void setData(List <MovementRequest> request, MovementResponse response, List<Movement> entities);
}
