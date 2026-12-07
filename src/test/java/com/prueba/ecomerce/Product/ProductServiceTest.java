package com.prueba.ecomerce.Product;

import com.prueba.ecomerce.Product.Application.DTO.ProductResponse;
import com.prueba.ecomerce.Product.Application.Service.ProductService;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Mapper.ProductMapper;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private ProductMapper productMapper;

    @InjectMocks
    private ProductService productService;

    @Test
    @SuppressWarnings("unchecked")
    void searchShouldQueryRepositoryWithSpecification() {
        Products product = new Products();
        product.setId(1L);
        product.setName("Lámpara");
        product.setPrice(new BigDecimal("185000"));

        ProductResponse response = new ProductResponse();
        response.setId(1L);
        response.setName("Lámpara");

        when(productRepository.findAll(any(Specification.class))).thenReturn(List.of(product));
        when(productMapper.toResponses(List.of(product))).thenReturn(List.of(response));

        List<ProductResponse> result = productService.search(
                "Lámpara", null, 1L, null, null,
                new BigDecimal("100000"), new BigDecimal("200000"), true, null
        );

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getName()).isEqualTo("Lámpara");
        verify(productRepository).findAll(any(Specification.class));
    }
}
