package com.prueba.ecomerce.Movement.Application.Service;

import com.prueba.ecomerce.Auth.Domain.CustomUserDetails;
import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import com.prueba.ecomerce.DiscountParam.Domain.Repository.DiscountRepository;
import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.Movement.Application.DTO.MovementAuditResponse;
import com.prueba.ecomerce.Movement.Application.DTO.MovementRequest;
import com.prueba.ecomerce.Movement.Application.DTO.MovementResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopCustomerResponse;
import com.prueba.ecomerce.Movement.Application.DTO.TopProductResponse;
import com.prueba.ecomerce.Movement.Application.Service.CreateImpl.MovementCreateMap;
import com.prueba.ecomerce.Movement.Application.Service.CreateImpl.ValidateDiscountMovement;
import com.prueba.ecomerce.Movement.Domain.Entity.Movement;
import com.prueba.ecomerce.Movement.Domain.Entity.MovementType;
import com.prueba.ecomerce.Movement.Domain.Repository.MovementRepository;
import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Mapper.ProductMapper;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import com.prueba.ecomerce.Product.Domain.Repository.ProductWarehouseRepository;
import com.prueba.ecomerce.User.Domain.Entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Service
@RequiredArgsConstructor
public class MovementService {

    private final MovementRepository movementRepository;
    private final ProductWarehouseRepository productWarehouseRepository;
    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final DiscountRepository discountRepository;

    private final List<MovementCreateMap> movementCreateMaps;


    public MovementResponse create(List <MovementRequest> request){
        List<Movement> entities = new ArrayList<>();
        MovementResponse response = new  MovementResponse();
        setMovementCreateMaps(request,entities,response);
        movementRepository.saveAll(entities);
        return response;
    }

    public boolean hasUsedRandomOrder() {
        User currentUser = resolveAuthenticatedUser();
        if (currentUser == null) {
            return false;
        }
        return movementRepository.existsByUserAndDescriptionStartingWith(
                currentUser,
                ValidateDiscountMovement.RANDOM_ORDER_PREFIX
        );
    }

    public Map<String, Object> getDiscountStatus() {
        LocalDateTime now = LocalDateTime.now();
        DiscountParam activePromo = discountRepository
                .findFirstByStatusTrueAndInitialDateLessThanEqualAndFinalDateGreaterThanEqual(now, now)
                .orElse(null);

        boolean hasActivePromo = activePromo != null;
        BigDecimal promoPercentage = hasActivePromo ? activePromo.getDiscount() : BigDecimal.ZERO;

        User currentUser = resolveAuthenticatedUser();
        boolean used = currentUser != null && movementRepository.existsByUserAndDescriptionStartingWith(
                currentUser,
                ValidateDiscountMovement.RANDOM_ORDER_PREFIX
        );

        BigDecimal frequentBonus = BigDecimal.ZERO;
        if (hasActivePromo && currentUser != null) {
            long purchases = movementRepository.countCustomerPurchases(
                    currentUser,
                    MovementType.BOUGHT,
                    now.minusMonths(6)
            );
            if (purchases >= 10) {
                frequentBonus = new BigDecimal("5");
            }
        }

        return Map.of(
                "used", used,
                "hasActivePromo", hasActivePromo,
                "promoDiscountPercentage", promoPercentage,
                "frequentCustomerBonus", frequentBonus
        );
    }

    public List<ProductResponse> generateRandomOrderPreview() {
        if (hasUsedRandomOrder()) {
            throw new CustomException("Ya utilizaste tu única oportunidad de pedido aleatorio con 50% de descuento");
        }

        List<Long> availableProductIds = new ArrayList<>(
                productWarehouseRepository.findAll().stream()
                        .filter(pw -> pw.getProducts() != null
                                && Boolean.TRUE.equals(pw.getProducts().getStatus())
                                && (pw.getCurrentStock() - pw.getCommitedStock()) > 0)
                        .map(pw -> pw.getProducts().getId())
                        .distinct()
                        .toList()
        );

        if (availableProductIds.isEmpty()) {
            throw new CustomException("No hay productos activos con stock disponible para pedido aleatorio");
        }

        Collections.shuffle(availableProductIds);
        int maxCount = Math.min(3, availableProductIds.size());
        int pickCount = ThreadLocalRandom.current().nextInt(1, maxCount + 1);
        List<Long> pickedIds = availableProductIds.subList(0, pickCount);

        List<Products> products = productRepository.findAllById(pickedIds);
        return productMapper.toResponses(products);
    }

    private User resolveAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null
                && authentication.isAuthenticated()
                && authentication.getPrincipal() instanceof CustomUserDetails userDetails) {
            return userDetails.getUser();
        }
        return null;
    }

    public MovementResponse getByReference(UUID reference){
        List<Movement> entities = movementRepository.findAllByReference(reference);
        MovementResponse response = new  MovementResponse();
        setMovementCreateMaps(List.of(),entities,response);
        return response;
    }

    public List<MovementAuditResponse> getAllAudit() {
        return movementRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(m -> MovementAuditResponse.builder()
                        .id(m.getId())
                        .reference(m.getReference())
                        .movementType(m.getMovementType())
                        .movementTypeLabel(m.getMovementType() != null ? m.getMovementType().getValue() : "")
                        .productCode(m.getProducts() != null ? m.getProducts().getCode() : "")
                        .productName(m.getProducts() != null ? m.getProducts().getName() : "")
                        .warehouseName(m.getWarehouse() != null ? m.getWarehouse().getName() : "")
                        .userName(m.getUser() != null ? m.getUser().getName() : "Sistema")
                        .userEmail(m.getUser() != null ? m.getUser().getEmail() : "—")
                        .quantity(m.getQuantity())
                        .productPrice(m.getProductPrice())
                        .discountPercentage(m.getDiscountPercentage())
                        .discountAmount(m.getDiscountAmount())
                        .finalPrice(m.getFinalPrice())
                        .description(m.getDescription())
                        .createdAt(m.getCreatedAt())
                        .build())
                .toList();
    }

    public List<TopProductResponse> getTop5SellingProducts() {
        return movementRepository.findTopSellingProducts(MovementType.BOUGHT, PageRequest.of(0, 5));
    }

    public List<TopCustomerResponse> getTop5FrequentCustomers() {
        return movementRepository.findTopFrequentCustomers(MovementType.BOUGHT, PageRequest.of(0, 5));
    }

    private void setMovementCreateMaps(List<MovementRequest> requests, List<Movement> entities, MovementResponse response){
        movementCreateMaps.forEach(
                movementCreateMap -> movementCreateMap.setData(requests,response,entities)
        );
    }

}
