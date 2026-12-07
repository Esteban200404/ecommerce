package com.prueba.ecomerce.DiscountParam.Application.DTO;

import jakarta.persistence.Column;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record DiscountParamRequest(
        BigDecimal discount,

        LocalDateTime initialDate,

        LocalDateTime finalDate,

        Boolean status
        ) {
}
