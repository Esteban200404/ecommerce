package com.prueba.ecomerce.Movement.Application.Controller;

import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.Service.MovementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/movement")
@RequiredArgsConstructor
public class MovementController {

    private final MovementService movementService;

    @PostMapping("/buy")
    private MovementResponse buy(@RequestBody List<MovementRequest> requests){
        return movementService.create(requests);
    }

    @GetMapping("/get/{reference}")
    private MovementResponse getByReference(@PathVariable UUID reference){
        return movementService.getByReference(reference);
    }

}
