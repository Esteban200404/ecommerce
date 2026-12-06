package com.prueba.ecomerce.Product.Domain.Entity;

import com.prueba.ecomerce.Category.Domain.Entity.Category;
import com.prueba.ecomerce.Type.Domain.Entity.Type;
import com.prueba.ecomerce.UnitMeasurement.Domain.Entity.UnitMeasurement;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Products {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "code", nullable = false, length = 255)
    private String code;

    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "description", nullable = false, length = 255)
    private String description;

    @ManyToOne
    @JoinColumn(name = "type_id", nullable = false)
    private Type type;

    @ManyToOne
    @JoinColumn(name = "category", nullable = false)
    private Category category;

    @ManyToOne
    @JoinColumn(name = "unit", nullable = false)
    private UnitMeasurement unitMeasurement;

    @Column(name = "min_stock", nullable = false, length = 255)
    private String minstock;

    @Column(name = "max_stock", nullable = false, length = 255)
    private String maxstock;

    @Column(name = "status", nullable = false, length = 255)
    private Boolean status;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    private LocalDateTime updatedAt;


}
