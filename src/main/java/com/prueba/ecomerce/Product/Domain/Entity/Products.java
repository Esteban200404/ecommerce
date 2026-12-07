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

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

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

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "type_id", nullable = false)
    private Type type;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category", nullable = false)
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "unit", nullable = false)
    private UnitMeasurement unitMeasurement;

    @Column(name = "min_stock", nullable = false, length = 255)
    private String minstock;

    @Column(name = "max_stock", nullable = false, length = 255)
    private String maxstock;

    @Column(name = "price", nullable = false)
    private BigDecimal price;

    @Lob
    @Column(name = "photo")
    private byte[] photo;

    @Column(name = "status", nullable = false, length = 255)
    private Boolean status;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @OneToMany(fetch = FetchType.LAZY , cascade = CascadeType.ALL, orphanRemoval = true, mappedBy = "products" )
    private List<ProductWarehouse> productWarehouses = new ArrayList<>();

    public void addProductWarehouse(ProductWarehouse productWarehouse) {
        productWarehouses.add(productWarehouse);
        productWarehouse.setProducts(this);
    }

    public void removeProductWarehouse(ProductWarehouse productWarehouse) {
        productWarehouses.remove(productWarehouse);
        productWarehouse.setProducts(null);
    }


    public void setPhoto(String photoString) {
        this.photo = Base64.getDecoder().decode(photoString);
    }

    public String getPhoto(){
        return Base64.getEncoder().encodeToString(this.photo);
    }


}
