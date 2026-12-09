package com.prueba.ecomerce.Infraestructure.Seeder;

import com.prueba.ecomerce.Category.Domain.Entity.Category;
import com.prueba.ecomerce.Category.Domain.Repository.CategoryRepository;
import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import com.prueba.ecomerce.DiscountParam.Domain.Repository.DiscountRepository;
import com.prueba.ecomerce.Product.Domain.Entity.ProductWarehouse;
import com.prueba.ecomerce.Product.Domain.Entity.Products;
import com.prueba.ecomerce.Product.Domain.Repository.ProductRepository;
import com.prueba.ecomerce.Type.Domain.Entity.Type;
import com.prueba.ecomerce.Type.Domain.Repository.TypeRepository;
import com.prueba.ecomerce.UnitMeasurement.Domain.Entity.UnitMeasurement;
import com.prueba.ecomerce.UnitMeasurement.Domain.Repository.UnitMeasurementRepository;
import com.prueba.ecomerce.User.Domain.Entity.Role;
import com.prueba.ecomerce.User.Domain.Entity.User;
import com.prueba.ecomerce.User.Domain.Repository.UserRepository;
import com.prueba.ecomerce.Warehouse.Domain.Entity.Warehouse;
import com.prueba.ecomerce.Warehouse.Domain.Repository.WarehouseRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private static final String DEFAULT_PLACEHOLDER_BASE64 =
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final TypeRepository typeRepository;
    private final UnitMeasurementRepository unitMeasurementRepository;
    private final WarehouseRepository warehouseRepository;
    private final DiscountRepository discountRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbcTemplate;

    @Override
    @Transactional
    public void run(String... args) {
        ensureMovementAuditTrigger();
        seedUsers();
        List<Category> categories = seedCategories();
        List<Type> types = seedTypes();
        List<UnitMeasurement> units = seedUnitMeasurements();
        List<Warehouse> warehouses = seedWarehouses();
        seedDiscounts();
        seedProducts(categories, types, units, warehouses);
        log.info("Database seeding completed.");
    }

    private void seedUsers() {
        if (userRepository.count() > 0) {
            return;
        }

        User admin = new User();
        admin.setName("Administrador Principal");
        admin.setEmail("admin@ecommerce.com");
        admin.setPassword(passwordEncoder.encode("Admin123*"));
        admin.setActive(true);
        admin.setRole(Role.ADMIN);

        User cliente = new User();
        cliente.setName("Cliente Demo");
        cliente.setEmail("cliente@ecommerce.com");
        cliente.setPassword(passwordEncoder.encode("Cliente123*"));
        cliente.setActive(true);
        cliente.setRole(Role.DEFAULT);

        User camila = new User();
        camila.setName("Camila Rojas");
        camila.setEmail("camila@ecommerce.com");
        camila.setPassword(passwordEncoder.encode("Camila123*"));
        camila.setActive(true);
        camila.setRole(Role.DEFAULT);

        userRepository.saveAll(List.of(admin, cliente, camila));
        log.info("Seeded users (admin@ecommerce.com / Admin123*, cliente@ecommerce.com / Cliente123*).");
    }

    private List<Category> seedCategories() {
        if (categoryRepository.count() > 0) {
            return categoryRepository.findAll();
        }

        Category electronica = new Category();
        electronica.setName("Electrónica");
        electronica.setDescription("Dispositivos, audio y accesorios tecnológicos.");
        electronica.setStatus(true);

        Category hogar = new Category();
        hogar.setName("Hogar y Diseño");
        hogar.setDescription("Artículos de decoración y mobiliario minimalista.");
        hogar.setStatus(true);

        Category accesorios = new Category();
        accesorios.setName("Accesorios");
        accesorios.setDescription("Complementos de uso diario y organización.");
        accesorios.setStatus(true);

        List<Category> saved = categoryRepository.saveAll(List.of(electronica, hogar, accesorios));
        log.info("Seeded {} categories.", saved.size());
        return saved;
    }

    private List<Type> seedTypes() {
        if (typeRepository.count() > 0) {
            return typeRepository.findAll();
        }

        Type fisico = new Type();
        fisico.setName("Producto Físico");
        fisico.setDescription("Artículo tangible con control de inventario en bodega.");
        fisico.setStatus(true);

        Type edicionLimitada = new Type();
        edicionLimitada.setName("Edición Limitada");
        edicionLimitada.setDescription("Referencias exclusivas de colección con unidades acotadas.");
        edicionLimitada.setStatus(true);

        Type setColeccion = new Type();
        setColeccion.setName("Set Colección");
        setColeccion.setDescription("Paquetes combinados de varias piezas.");
        setColeccion.setStatus(true);

        List<Type> saved = typeRepository.saveAll(List.of(fisico, edicionLimitada, setColeccion));
        log.info("Seeded {} types.", saved.size());
        return saved;
    }

    private List<UnitMeasurement> seedUnitMeasurements() {
        if (unitMeasurementRepository.count() > 0) {
            return unitMeasurementRepository.findAll();
        }

        UnitMeasurement unidad = new UnitMeasurement(null, "Unidad", "UND", true);
        UnitMeasurement caja = new UnitMeasurement(null, "Caja", "CJ", true);
        UnitMeasurement kilogramo = new UnitMeasurement(null, "Kilogramo", "KG", true);
        UnitMeasurement litro = new UnitMeasurement(null, "Litro", "L", true);

        List<UnitMeasurement> saved = unitMeasurementRepository.saveAll(List.of(unidad, caja, kilogramo, litro));
        log.info("Seeded {} unit measurements.", saved.size());
        return saved;
    }

    private List<Warehouse> seedWarehouses() {
        if (warehouseRepository.count() > 0) {
            return warehouseRepository.findAll();
        }

        Warehouse central = new Warehouse();
        central.setName("Bodega Central");
        central.setDescription("Almacén principal de distribución nacional.");
        central.setLocation("Zona Franca Norte, Bloque B");
        central.setStatus(true);

        Warehouse boutique = new Warehouse();
        boutique.setName("Punto Boutique Sur");
        boutique.setDescription("Inventario de exhibición y entregas rápidas.");
        boutique.setLocation("Av. Principal #45-18");
        boutique.setStatus(true);

        Warehouse norte = new Warehouse();
        norte.setName("Bodega Norte");
        norte.setDescription("Respaldo logístico y almacenamiento regional.");
        norte.setLocation("Parque Industrial Km 4");
        norte.setStatus(true);

        List<Warehouse> saved = warehouseRepository.saveAll(List.of(central, boutique, norte));
        log.info("Seeded {} warehouses.", saved.size());
        return saved;
    }

    private void seedDiscounts() {
        if (discountRepository.count() > 0) {
            return;
        }

        LocalDateTime now = LocalDateTime.now();

        DiscountParam activeDiscount = new DiscountParam();
        activeDiscount.setDiscount(new BigDecimal("10.00"));
        activeDiscount.setInitialDate(now.minusDays(1));
        activeDiscount.setFinalDate(now.plusDays(30));
        activeDiscount.setStatus(true);

        DiscountParam seasonalDiscount = new DiscountParam();
        seasonalDiscount.setDiscount(new BigDecimal("15.00"));
        seasonalDiscount.setInitialDate(now.plusDays(31));
        seasonalDiscount.setFinalDate(now.plusDays(60));
        seasonalDiscount.setStatus(false);

        discountRepository.saveAll(List.of(activeDiscount, seasonalDiscount));
        log.info("Seeded discount parameters.");
    }

    private void seedProducts(
            List<Category> categories,
            List<Type> types,
            List<UnitMeasurement> units,
            List<Warehouse> warehouses
    ) {
        if (productRepository.count() > 0 || categories.isEmpty() || types.isEmpty() || units.isEmpty() || warehouses.isEmpty()) {
            return;
        }

        Category electronica = categories.get(0);
        Category hogar = categories.size() > 1 ? categories.get(1) : electronica;
        Category accesorios = categories.size() > 2 ? categories.get(2) : electronica;

        Type fisico = types.get(0);
        Type edicionLimitada = types.size() > 1 ? types.get(1) : fisico;
        Type setColeccion = types.size() > 2 ? types.get(2) : fisico;

        UnitMeasurement unidad = units.get(0);
        UnitMeasurement caja = units.size() > 1 ? units.get(1) : unidad;

        Warehouse central = warehouses.get(0);
        Warehouse boutique = warehouses.size() > 1 ? warehouses.get(1) : central;

        Products p1 = buildProduct("PRD-001", "Lámpara de Mesa Travertino",
                "Luminaria cálida con base en piedra natural tallada a mano.",
                hogar, fisico, unidad, "5", "40", new BigDecimal("185000"), central, 20L, boutique, 8L);

        Products p2 = buildProduct("PRD-002", "Audífonos Studio Minimal",
                "Cancelación activa de ruido, acabado mate y 32 horas de batería.",
                electronica, edicionLimitada, unidad, "5", "60", new BigDecimal("420000"), central, 15L, boutique, 6L);

        Products p3 = buildProduct("PRD-003", "Set Cerámica Artesanal",
                "Juego de 4 piezas esmaltadas en tono arena y textura orgánica.",
                hogar, setColeccion, caja, "4", "50", new BigDecimal("145000"), central, 25L, boutique, 10L);

        Products p4 = buildProduct("PRD-004", "Cargador Inalámbrico Nogal",
                "Base de carga rápida magnética con cubierta en madera natural.",
                electronica, fisico, unidad, "8", "80", new BigDecimal("110000"), central, 30L, boutique, 12L);

        Products p5 = buildProduct("PRD-005", "Organizador de Escritorio Cuero",
                "Bandeja modular en cuero curtido vegetal con compartimentos.",
                accesorios, fisico, unidad, "6", "45", new BigDecimal("165000"), central, 18L, boutique, 7L);

        Products p6 = buildProduct("PRD-006", "Parlante Portátil Acústico",
                "Sonido envolvente 360 grados con tejido natural resistente.",
                electronica, edicionLimitada, unidad, "4", "35", new BigDecimal("290000"), central, 14L, boutique, 5L);

        productRepository.saveAll(List.of(p1, p2, p3, p4, p5, p6));
        log.info("Seeded 6 products with warehouse stock.");
    }

    private Products buildProduct(
            String code,
            String name,
            String description,
            Category category,
            Type type,
            UnitMeasurement unit,
            String minStock,
            String maxStock,
            BigDecimal price,
            Warehouse mainWarehouse,
            Long mainStock,
            Warehouse secondaryWarehouse,
            Long secondaryStock
    ) {
        Products product = new Products();
        product.setCode(code);
        product.setName(name);
        product.setDescription(description);
        product.setCategory(category);
        product.setType(type);
        product.setUnitMeasurement(unit);
        product.setMinstock(minStock);
        product.setMaxstock(maxStock);
        product.setPrice(price);
        product.setPhoto(loadSeedImageBase64(code));
        product.setStatus(true);

        ProductWarehouse pw1 = new ProductWarehouse();
        pw1.setWarehouse(mainWarehouse);
        pw1.setCurrentStock(mainStock);
        pw1.setCommitedStock(0L);
        product.addProductWarehouse(pw1);

        if (!secondaryWarehouse.getId().equals(mainWarehouse.getId())) {
            ProductWarehouse pw2 = new ProductWarehouse();
            pw2.setWarehouse(secondaryWarehouse);
            pw2.setCurrentStock(secondaryStock);
            pw2.setCommitedStock(0L);
            product.addProductWarehouse(pw2);
        }

        return product;
    }

    private String loadSeedImageBase64(String code) {
        ClassPathResource resource = new ClassPathResource("seed-images/" + code + ".img");
        if (!resource.exists()) {
            return DEFAULT_PLACEHOLDER_BASE64;
        }
        try {
            return Base64.getEncoder().encodeToString(resource.getContentAsByteArray());
        } catch (IOException e) {
            log.warn("No se pudo cargar la imagen semilla para {}: {}", code, e.getMessage());
            return DEFAULT_PLACEHOLDER_BASE64;
        }
    }

    private void ensureMovementAuditTrigger() {
        String triggerSql = """
                CREATE OR ALTER TRIGGER dbo.trg_movement_audit
                ON dbo.movement
                AFTER INSERT, UPDATE, DELETE
                AS
                BEGIN
                    SET NOCOUNT ON;

                    -- INSERT
                    INSERT INTO dbo.movement_audit (movement_id, user_id, action, old_values, new_values, changed_at)
                    SELECT
                        i.id,
                        i.user_id,
                        'INSERT',
                        NULL,
                        (SELECT i.* FOR JSON PATH, WITHOUT_ARRAY_WRAPPER),
                        SYSUTCDATETIME()
                    FROM inserted i
                    LEFT JOIN deleted d ON d.id = i.id
                    WHERE d.id IS NULL;

                    -- UPDATE
                    INSERT INTO dbo.movement_audit (movement_id, user_id, action, old_values, new_values, changed_at)
                    SELECT
                        i.id,
                        i.user_id,
                        'UPDATE',
                        (SELECT d.* FOR JSON PATH, WITHOUT_ARRAY_WRAPPER),
                        (SELECT i.* FOR JSON PATH, WITHOUT_ARRAY_WRAPPER),
                        SYSUTCDATETIME()
                    FROM inserted i
                    INNER JOIN deleted d ON d.id = i.id;

                    -- DELETE
                    INSERT INTO dbo.movement_audit (movement_id, user_id, action, old_values, new_values, changed_at)
                    SELECT
                        d.id,
                        d.user_id,
                        'DELETE',
                        (SELECT d.* FOR JSON PATH, WITHOUT_ARRAY_WRAPPER),
                        NULL,
                        SYSUTCDATETIME()
                    FROM deleted d
                    LEFT JOIN inserted i ON i.id = d.id
                    WHERE i.id IS NULL;
                END
                """;
        try {
            jdbcTemplate.execute(triggerSql);
            log.info("Ensured dbo.trg_movement_audit trigger on dbo.movement.");
        } catch (Exception e) {
            log.warn("Could not ensure dbo.trg_movement_audit trigger: {}", e.getMessage());
        }
    }
}
