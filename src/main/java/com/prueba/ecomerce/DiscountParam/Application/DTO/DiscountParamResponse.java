package com.prueba.ecomerce.DiscountParam.Application.DTO;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class DiscountParamResponse {
    private Long id;

    private BigDecimal discount;

    private LocalDateTime initialDate;

    private LocalDateTime finalDate;

    private Boolean status;

    private LocalDateTime createAt;
}
