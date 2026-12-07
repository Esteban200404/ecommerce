package com.prueba.ecomerce.Movement;

import com.prueba.ecomerce.Movement.Application.DTO.MovementAuditResponse;
import com.prueba.ecomerce.Movement.Application.Service.MovementService;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.User.Domain.Entity.User;
import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MovementServiceTest {

    @Mock
    private MovementRepository movementRepository;

    @InjectMocks
    private MovementService movementService;

    @Test
    void getAllAuditShouldMapMovementFields() {
        Products p = new Products();
        p.setCode("PRD-001");
        p.setName("Lámpara");

        Warehouse w = new Warehouse();
        w.setName("Bodega Central");

        User u = new User();
        u.setName("Admin");
        u.setEmail("admin@ecommerce.com");

        Movement m = new Movement();
        m.setId(UUID.randomUUID());
        m.setReference(UUID.randomUUID());
        m.setProducts(p);
        m.setWarehouse(w);
        m.setUser(u);
        m.setMovementType(MovementType.BOUGHT);
        m.setQuantity(2);
        m.setProductPrice(new BigDecimal("100000"));
        m.setFinalPrice(new BigDecimal("180000"));
        m.setDescription("Compra cliente");

        when(movementRepository.findAllByOrderByCreatedAtDesc()).thenReturn(List.of(m));

        List<MovementAuditResponse> audit = movementService.getAllAudit();

        assertThat(audit).hasSize(1);
        assertThat(audit.get(0).getProductCode()).isEqualTo("PRD-001");
        assertThat(audit.get(0).getUserEmail()).isEqualTo("admin@ecommerce.com");
        assertThat(audit.get(0).getMovementTypeLabel()).isEqualTo("Compra");
    }
}
