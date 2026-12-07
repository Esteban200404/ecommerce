package com.prueba.ecomerce.Audit.Application.Service;

import com.prueba.ecomerce.Audit.Application.DTO.AuditResponse;
import com.prueba.ecomerce.Audit.Domain.Mapping.MovementAuditMapper;
import com.prueba.ecomerce.Audit.Domain.Repository.MovementAuditRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MovementAuditService {

    private final MovementAuditRepository movementAuditRepository;
    private final MovementAuditMapper movementAuditMapper;

    public List<AuditResponse> getAll() {
        return movementAuditMapper.toResponses(
                movementAuditRepository.findAllByOrderByChangedAtDesc()
        );
    }
}
