package com.prueba.ecomerce;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
@Disabled("Test de integración completo: requiere SQL Server levantado. Los tests unitarios corren de forma independiente.")
class EcomerceApplicationTests {

    @Test
    void contextLoads() {
    }
}
