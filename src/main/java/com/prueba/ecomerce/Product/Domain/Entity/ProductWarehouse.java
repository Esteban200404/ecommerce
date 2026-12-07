package com.prueba.ecomerce.Product.Domain.Entity;

import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "product_warehouse")
public class ProductWarehouse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;

    @ManyToOne(fetch = FetchType.LAZY )
    @JoinColumn(nullable = false, name = "product_id")
    private Products products;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(nullable = false, name = "warehouse_id")
    private Warehouse warehouse;

    @Column(nullable = false, name = "current_stock")
    private Long currentStock;

    @Column(nullable = false, name = "commited_stock")
    private Long commitedStock;

    @Column(nullable = false, name = "update_at")
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
