package com.prueba.ecomerce.Movement;

import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import com.prueba.ecomerce.DiscountParam.Domain.Repository.DiscountRepository;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.Service.CreateImpl.ValidateDiscountMovement;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ValidateDiscountMovementTest {

    @Mock
    private DiscountRepository discountRepository;

    @Mock
    private MovementRepository movementRepository;

    @InjectMocks
    private ValidateDiscountMovement validateDiscountMovement;

    @Test
    void shouldApply50PercentForRandomOrderInsideTimeRange() {
        DiscountParam promo = new DiscountParam(
                1L, new BigDecimal("10.00"),
                LocalDateTime.now().minusDays(1),
                LocalDateTime.now().plusDays(10),
                true, LocalDateTime.now()
        );
        when(discountRepository.findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(any(), any()))
                .thenReturn(Optional.of(promo));

        Movement movement = new Movement();
        movement.setProductPrice(new BigDecimal("100000"));
        movement.setQuantity(2);

        validateDiscountMovement.setData(
                List.of(new MovementRequest(1L, 2, true)),
                new MovementResponse(),
                List.of(movement)
        );

        assertThat(movement.getDiscountPercentage()).isEqualByComparingTo("50");
        assertThat(movement.getDiscountAmount()).isEqualByComparingTo("100000.00");
        assertThat(movement.getFinalPrice()).isEqualByComparingTo("100000.00");
    }

    @Test
    void shouldApplyZeroPercentForRandomOrderOutsideTimeRange() {
        when(discountRepository.findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(any(), any()))
                .thenReturn(Optional.empty());

        Movement movement = new Movement();
        movement.setProductPrice(new BigDecimal("100000"));
        movement.setQuantity(1);

        validateDiscountMovement.setData(
                List.of(new MovementRequest(1L, 1, true)),
                new MovementResponse(),
                List.of(movement)
        );

        assertThat(movement.getDiscountPercentage()).isEqualByComparingTo("0");
        assertThat(movement.getDiscountAmount()).isEqualByComparingTo("0.00");
        assertThat(movement.getFinalPrice()).isEqualByComparingTo("100000.00");
    }

    @Test
    void shouldApplyConfigured10PercentForNormalOrderInsideTimeRange() {
        DiscountParam promo = new DiscountParam(
                1L, new BigDecimal("10.00"),
                LocalDateTime.now().minusDays(1),
                LocalDateTime.now().plusDays(10),
                true, LocalDateTime.now()
        );
        when(discountRepository.findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(any(), any()))
                .thenReturn(Optional.of(promo));

        Movement movement = new Movement();
        movement.setProductPrice(new BigDecimal("100000"));
        movement.setQuantity(1);

        validateDiscountMovement.setData(
                List.of(new MovementRequest(1L, 1, false)),
                new MovementResponse(),
                List.of(movement)
        );

        assertThat(movement.getDiscountPercentage()).isEqualByComparingTo("10.00");
        assertThat(movement.getDiscountAmount()).isEqualByComparingTo("10000.00");
        assertThat(movement.getFinalPrice()).isEqualByComparingTo("90000.00");
    }
}
