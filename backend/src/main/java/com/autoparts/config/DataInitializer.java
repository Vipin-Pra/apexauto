package com.autoparts.config;

import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import com.autoparts.repository.FitmentRepository;
import com.autoparts.repository.ProductRepository;
import com.autoparts.repository.VehicleRepository;
import com.autoparts.user.entity.Role;
import com.autoparts.user.entity.User;
import com.autoparts.user.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final VehicleRepository vehicleRepository;
    private final ProductRepository productRepository;
    private final FitmentRepository fitmentRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            UserRepository userRepository,
            VehicleRepository vehicleRepository,
            ProductRepository productRepository,
            FitmentRepository fitmentRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.vehicleRepository = vehicleRepository;
        this.productRepository = productRepository;
        this.fitmentRepository = fitmentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedUsers();
        seedVehiclesAndProducts();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            log.info("Seeding default Admin and Customer accounts...");

            User admin = User.builder()
                    .fullName("Platform Administrator")
                    .email("admin@autoparts.com")
                    .password(passwordEncoder.encode("Password123!"))
                    .phone("+1 (555) 000-0001")
                    .role(Role.ADMIN)
                    .enabled(true)
                    .build();

            User customer = User.builder()
                    .fullName("Jane Mechanic")
                    .email("customer@autoparts.com")
                    .password(passwordEncoder.encode("Password123!"))
                    .phone("+1 (555) 234-5678")
                    .role(Role.CUSTOMER)
                    .enabled(true)
                    .build();

            userRepository.saveAll(List.of(admin, customer));
            log.info("Default accounts created: admin@autoparts.com and customer@autoparts.com");
        }
    }

    private void seedVehiclesAndProducts() {
        if (vehicleRepository.count() == 0 && productRepository.count() == 0) {
            log.info("Seeding vehicles, auto parts catalog, and fitment mappings...");

            Vehicle v1 = vehicleRepository.save(Vehicle.builder()
                    .year(2020).make("Honda").model("Accord").submodel("EX").engine("2.0L Turbo").build());

            Vehicle v2 = vehicleRepository.save(Vehicle.builder()
                    .year(2021).make("Toyota").model("Camry").submodel("SE").engine("2.5L 4-Cylinder").build());

            Vehicle v3 = vehicleRepository.save(Vehicle.builder()
                    .year(2022).make("Ford").model("F-150").submodel("XLT").engine("3.5L EcoBoost V6").build());

            Vehicle v4 = vehicleRepository.save(Vehicle.builder()
                    .year(2019).make("BMW").model("330i").submodel("Base").engine("2.0L Turbo").build());

            Vehicle v5 = vehicleRepository.save(Vehicle.builder()
                    .year(2020).make("Chevrolet").model("Silverado 1500").submodel("LT").engine("5.3L EcoTec3 V8").build());

            // Products
            Product p1 = productRepository.save(Product.builder()
                    .sku("BRK-BREM-001")
                    .name("Brembo Ceramic Front Brake Pads")
                    .description("Premium ceramic formulation offering maximum stopping power with ultra-low brake dust and zero noise.")
                    .price(new BigDecimal("69.99"))
                    .stockQuantity(35)
                    .oemPartNumber("OEM-BRK-4501")
                    .category("Brakes")
                    .brand("Brembo")
                    .imageUrl("https://images.unsplash.com/photo-1600703136783-bdb5ef361912?auto=format&fit=crop&w=600&q=80")
                    .active(true)
                    .build());

            Product p2 = productRepository.save(Product.builder()
                    .sku("ALT-DENSO-101")
                    .name("Denso High-Output 160A Alternator")
                    .description("Heavy-duty high-amp alternator engineered to deliver reliable electrical power under extreme load.")
                    .price(new BigDecimal("189.99"))
                    .stockQuantity(12)
                    .oemPartNumber("OEM-ALT-160D")
                    .category("Electrical")
                    .brand("Denso")
                    .imageUrl("https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80")
                    .active(true)
                    .build());

            Product p3 = productRepository.save(Product.builder()
                    .sku("FLT-KN-301")
                    .name("K&N High-Flow Performance Air Filter")
                    .description("Washable and reusable high-flow engine air filter engineered to improve airflow and increase horsepower.")
                    .price(new BigDecimal("54.95"))
                    .stockQuantity(50)
                    .oemPartNumber("OEM-FLT-3324")
                    .category("Filters")
                    .brand("K&N")
                    .imageUrl("https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80")
                    .active(true)
                    .build());

            Product p4 = productRepository.save(Product.builder()
                    .sku("IGN-NGK-201")
                    .name("NGK Laser Iridium Spark Plug Set (Pack of 4)")
                    .description("Laser-welded iridium center electrode tip ensures high durability and greater spark efficiency.")
                    .price(new BigDecimal("42.50"))
                    .stockQuantity(60)
                    .oemPartNumber("OEM-SPK-9420")
                    .category("Ignition")
                    .brand("NGK")
                    .imageUrl("https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80")
                    .active(true)
                    .build());

            Product p5 = productRepository.save(Product.builder()
                    .sku("OIL-MOBIL-501")
                    .name("Mobil 1 Advanced Full Synthetic Motor Oil 5W-30 (5 Qt)")
                    .description("Advanced full synthetic motor oil designed to keep your engine running like new by providing outstanding wear protection.")
                    .price(new BigDecimal("34.99"))
                    .stockQuantity(80)
                    .oemPartNumber("OEM-OIL-5W30")
                    .category("Fluids & Lubricants")
                    .brand("Mobil 1")
                    .imageUrl("https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&q=80")
                    .active(true)
                    .build());

            Product p6 = productRepository.save(Product.builder()
                    .sku("BRK-BOSCH-002")
                    .name("Bosch QuietCast Premium Brake Rotors")
                    .description("Precision balanced with heat-dispersing aluminum coating for smooth, vibration-free deceleration.")
                    .price(new BigDecimal("84.50"))
                    .stockQuantity(24)
                    .oemPartNumber("OEM-ROT-8802")
                    .category("Brakes")
                    .brand("Bosch")
                    .imageUrl("https://images.unsplash.com/photo-1600703136783-bdb5ef361912?auto=format&fit=crop&w=600&q=80")
                    .active(true)
                    .build());

            // Fitments
            fitmentRepository.saveAll(List.of(
                    Fitment.builder().product(p1).vehicle(v1).build(),
                    Fitment.builder().product(p1).vehicle(v2).build(),
                    Fitment.builder().product(p2).vehicle(v1).build(),
                    Fitment.builder().product(p2).vehicle(v4).build(),
                    Fitment.builder().product(p3).vehicle(v1).build(),
                    Fitment.builder().product(p3).vehicle(v2).build(),
                    Fitment.builder().product(p3).vehicle(v3).build(),
                    Fitment.builder().product(p4).vehicle(v1).build(),
                    Fitment.builder().product(p4).vehicle(v2).build(),
                    Fitment.builder().product(p5).vehicle(v1).build(),
                    Fitment.builder().product(p5).vehicle(v2).build(),
                    Fitment.builder().product(p5).vehicle(v3).build(),
                    Fitment.builder().product(p5).vehicle(v5).build(),
                    Fitment.builder().product(p6).vehicle(v1).build(),
                    Fitment.builder().product(p6).vehicle(v2).build()
            ));

            log.info("Sample vehicles, catalog products, and fitments seeded successfully!");
        }
    }
}
