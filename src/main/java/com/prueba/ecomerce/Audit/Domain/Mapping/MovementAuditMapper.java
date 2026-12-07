package com.prueba.ecomerce.Audit.Domain.Mapping;

import com.prueba.ecomerce.Audit.Application.DTO.AuditResponse;
import com.prueba.ecomerce.Audit.Domain.Entity.MovementAudit;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface MovementAuditMapper {
    AuditResponse toResponse(MovementAudit entity);
    List<AuditResponse> toResponses(List<MovementAudit> entities);
}
