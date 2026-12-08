package com.prueba.ecomerce.Movement.Application.Service.CreateImpl;

import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Product.Domain.Entity.ProductWarehouse;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import com.prueba.ecomerce.Product.Domain.Repository.ProductWarehouseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Order(0)
public class CreateMovementWithProductsImpl implements MovementCreateMap{

    private final ProductRepository productsRepository;
    private final ProductWarehouseRepository productWarehouseRepository;

    @Override
    public void setData(
            List<MovementRequest> request,
            MovementResponse response,
            List<Movement> entities
    ) {
        if(request.isEmpty()) return;

        UUID reference = UUID.randomUUID();

        for (MovementRequest item : request) {

            // 1. Buscar producto
            Products product = productsRepository.findById(item.productId())
                    .orElseThrow(() ->
                            new CustomException(
                                    "Producto no encontrado: " + item.productId()
                            )
                    );

            // 2. Validar cantidad
            if (item.quantity() == null || item.quantity() <= 0) {
                throw new CustomException("La cantidad debe ser mayor a cero");
            }

            int remaining = item.quantity();

            // 3. Buscar almacenes del producto
            List<ProductWarehouse> warehouses = new ArrayList<>(
                    productWarehouseRepository
                            .findAllByProducts_Id(item.productId())
            );

            // 4. Ordenar por disponibilidad descendente
            warehouses.sort(
                    Comparator.comparingLong(
                            (ProductWarehouse pw) ->
                                    pw.getCurrentStock() - pw.getCommitedStock()
                    ).reversed()
            );

            // 5. Distribuir la cantidad entre almacenes
            for (ProductWarehouse pw : warehouses) {

                long availableStock =
                        pw.getCurrentStock() - pw.getCommitedStock();

                if (availableStock <= 0) {
                    continue;
                }

                if (remaining <= 0) {
                    break;
                }

                int movementQuantity = (int) Math.min(
                        remaining,
                        availableStock
                );

                // 6. Construir movimiento
                Movement movement = new Movement();

                movement.setProducts(product);
                movement.setWarehouse(pw.getWarehouse());
                movement.setUser(null);

                movement.setMovementType(MovementType.BOUGHT);

                movement.setQuantity(movementQuantity);
                movement.setProductPrice(product.getPrice());

                movement.setDescription("Salida de inventario");
                movement.setReference(reference);

                // 7. Agregar a la lista
                entities.add(movement);

                remaining -= movementQuantity;
            }

            // 8. Validar disponibilidad total
            if (remaining > 0) {
                throw new CustomException(
                        "Stock insuficiente para el producto: "
                                + product.getName()
                                + ". Faltan: " + remaining
                );
            }
        }
    }
}
