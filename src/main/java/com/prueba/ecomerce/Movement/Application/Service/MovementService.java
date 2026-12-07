package com.prueba.ecomerce.Movement.Application.Service;

import com.prueba.ecomerce.Movement.Application.DTO.MovementAuditResponse;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopCustomerResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopProductResponse;
import com.prueba.ecomerce.Movement.Application.Service.CreateImpl.MovementCreateMap;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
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

    public List<MovementAuditResponse> getAllAudit() {
        return movementRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(m -> MovementAuditResponse.builder()
                        .id(m.getId())
                        .reference(m.getReference())
                        .movementType(m.getMovementType())
                        .movementTypeLabel(m.getMovementType() != null ? m.getMovementType().getValue() : "")
                        .productCode(m.getProducts() != null ? m.getProducts().getCode() : "")
                        .productName(m.getProducts() != null ? m.getProducts().getName() : "")
                        .warehouseName(m.getWarehouse() != null ? m.getWarehouse().getName() : "")
                        .userName(m.getUser() != null ? m.getUser().getName() : "Sistema")
                        .userEmail(m.getUser() != null ? m.getUser().getEmail() : "—")
                        .quantity(m.getQuantity())
                        .productPrice(m.getProductPrice())
                        .discountPercentage(m.getDiscountPercentage())
                        .discountAmount(m.getDiscountAmount())
                        .finalPrice(m.getFinalPrice())
                        .description(m.getDescription())
                        .createdAt(m.getCreatedAt())
                        .build())
                .toList();
    }

    public List<TopProductResponse> getTop5SellingProducts() {
        return movementRepository.findTopSellingProducts(MovementType.BOUGHT, PageRequest.of(0, 5));
    }

    public List<TopCustomerResponse> getTop5FrequentCustomers() {
        return movementRepository.findTopFrequentCustomers(MovementType.BOUGHT, PageRequest.of(0, 5));
    }

    private void setMovementCreateMaps(List<MovementRequest> requests, List<Movement> entities, MovementResponse response){
        movementCreateMaps.forEach(
                movementCreateMap -> movementCreateMap.setData(requests,response,entities)
        );
    }

}
