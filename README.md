# 🚗 Automotive Parts E-Commerce Platform (Full-Stack Backend)

Enterprise-grade Spring Boot backend service powering an Automotive Spare Parts Marketplace with Year-Make-Model (YMM) fitment resolution, JWT authentication, persistent cart, Stripe payment gateway, inventory locking, and admin dashboard management.

---

## 1. Tech Stack & Prerequisites

- **Language**: Java 17 / Java 21 (Eclipse Adoptium Temurin 17 LTS)
- **Framework**: Spring Boot 3.2.5
- **Security & Tokens**: Spring Security 6, JJWT 0.12.5 (HMAC-SHA256, Refresh Token Rotation)
- **Payment Processing**: Stripe Java SDK 25.8.0 (Checkout Sessions, Idempotent Webhooks)
- **ORM & Data**: Spring Data JPA, Hibernate 6
- **Database**: MySQL 8.4 / 8.0 (`autoparts_db`), H2 Database (in-memory test slices)
- **API Documentation**: SpringDoc OpenAPI / Swagger UI (v2.5.0)
- **Build Tool**: Apache Maven 3.9.6
- **Testing**: JUnit 5, Mockito, Spring Boot Test, Spring Security Test

---

## 2. Complete Enterprise Package Structure

```text
src/main/java/com/autoparts/
├── AutopartsApplication.java
│
├── config/
│   ├── CorsConfig.java                 # Cross-Origin headers for Vite React & Next.js
│   ├── OpenApiConfig.java              # Swagger / OpenAPI documentation
│   └── SecurityConfig.java             # Stateless JWT filter chain, RBAC, 401/403 handlers
│
├── security/
│   ├── service/
│   │   ├── JwtService.java             # Access & refresh token generator and validator
│   │   └── CustomUserDetailsService.java
│   └── filter/
│       └── JwtAuthenticationFilter.java # Per-request Bearer token verification
│
├── user/
│   ├── entity/
│   │   ├── User.java                   # users table (email, password, role, profile)
│   │   └── Role.java                   # ROLE_CUSTOMER, ROLE_ADMIN
│   ├── repository/
│   │   └── UserRepository.java
│   ├── service/
│   │   ├── UserService.java
│   │   └── impl/UserServiceImpl.java
│   ├── controller/
│   │   └── UserController.java         # /api/v1/users/profile
│   └── dto/
│       ├── UserDTO.java
│       ├── UserProfileDTO.java
│       └── UpdateProfileRequestDTO.java
│
├── auth/
│   ├── entity/
│   │   └── RefreshToken.java           # Token rotation, revocation, expiry tracking
│   ├── repository/
│   │   └── RefreshTokenRepository.java
│   ├── service/
│   │   ├── AuthService.java
│   │   └── impl/AuthServiceImpl.java   # Register, login, token rotation & reuse detection
│   ├── controller/
│   │   └── AuthController.java         # /api/v1/auth/register, login, refresh, logout
│   └── dto/
│       ├── RegisterRequestDTO.java
│       ├── LoginRequestDTO.java
│       ├── TokenResponseDTO.java
│       └── RefreshTokenRequestDTO.java
│
├── cart/
│   ├── entity/
│   │   ├── Cart.java                   # User-linked persistent shopping cart
│   │   └── CartItem.java               # Cart line items with server-validated pricing
│   ├── repository/
│   │   ├── CartRepository.java
│   │   └── CartItemRepository.java
│   ├── service/
│   │   ├── CartService.java
│   │   └── impl/CartServiceImpl.java   # Add, update, remove items, clear cart
│   ├── controller/
│   │   └── CartController.java         # /api/v1/cart/**
│   └── dto/
│       ├── CartResponseDTO.java
│       ├── CartItemResponseDTO.java
│       ├── AddCartItemRequestDTO.java
│       └── UpdateCartItemRequestDTO.java
│
├── order/
│   ├── entity/
│   │   ├── Order.java                  # Order master (status, totals, addresses, Stripe session)
│   │   ├── OrderItem.java              # Line items capturing historic unit price at checkout
│   │   ├── OrderStatus.java            # PENDING, PAID, PROCESSING, SHIPPED, DELIVERED, CANCELLED
│   │   └── PaymentStatus.java          # UNPAID, PAID, FAILED, REFUNDED
│   ├── repository/
│   │   └── OrderRepository.java
│   ├── service/
│   │   ├── OrderService.java
│   │   └── impl/OrderServiceImpl.java
│   ├── controller/
│   │   └── OrderController.java        # /api/v1/orders/**
│   └── dto/
│       ├── CreateCheckoutRequestDTO.java
│       ├── ShippingAddressDTO.java
│       ├── OrderResponseDTO.java
│       └── OrderItemResponseDTO.java
│
├── payment/
│   ├── config/
│   │   └── StripeConfig.java           # Stripe SDK initializer with API key
│   ├── entity/
│   │   └── ProcessedStripeEvent.java   # Idempotency guard for Stripe webhooks
│   ├── repository/
│   │   └── ProcessedStripeEventRepository.java
│   ├── service/
│   │   ├── StripeGatewayService.java   # Mockable facade over Stripe Session and Webhook APIs
│   │   ├── StripeGatewayServiceImpl.java
│   │   ├── CheckoutService.java
│   │   ├── impl/CheckoutServiceImpl.java # Pessimistic locking & checkout session creation
│   │   ├── WebhookService.java
│   │   └── impl/WebhookServiceImpl.java  # Payment confirmation & stock restoration
│   ├── controller/
│   │   ├── CheckoutController.java     # /api/v1/checkout/create-session
│   │   └── PaymentWebhookController.java # /api/v1/payments/webhook
│   └── dto/
│       ├── CheckoutSessionResponseDTO.java
│       └── PaymentResponseDTO.java
│
├── admin/
│   ├── service/
│   │   ├── AdminService.java
│   │   └── impl/AdminServiceImpl.java  # Stats calculation, product, fitment, order management
│   ├── controller/
│   │   ├── AdminProductController.java # /api/v1/admin/products/**
│   │   ├── AdminFitmentController.java # /api/v1/admin/fitments/**
│   │   ├── AdminOrderController.java   # /api/v1/admin/orders/**
│   │   └── AdminDashboardController.java # /api/v1/admin/dashboard/stats
│   └── dto/
│       ├── AdminProductRequestDTO.java
│       ├── AdminOrderResponseDTO.java
│       ├── UpdateOrderStatusDTO.java
│       ├── UpdateStockRequestDTO.java
│       └── DashboardStatisticsDTO.java
│
├── controller/
│   ├── VehicleController.java          # YMM Cascading Search & Variant Resolution
│   ├── ProductController.java          # Catalog browsing, search & fitment filtering
│   └── FitmentController.java          # Compatibility verification endpoints
│
├── service/
│   ├── VehicleService.java             # Cascading YMM logic & ambiguity validation
│   ├── ProductService.java             # Product catalog queries & fitment filters
│   ├── FitmentService.java             # Part-to-vehicle compatibility mappings
│   └── impl/
│       ├── VehicleServiceImpl.java
│       ├── ProductServiceImpl.java
│       └── FitmentServiceImpl.java
│
├── repository/
│   ├── VehicleRepository.java          # YMM queries & variant resolution
│   ├── ProductRepository.java          # Product queries, locking, low stock count
│   └── FitmentRepository.java          # Fitment joins & compatibility lookups
│
├── entity/
│   ├── Vehicle.java                    # vehicles table (year, make, model, submodel, engine)
│   ├── Product.java                    # products table (sku, name, price, stockQuantity, oem)
│   └── Fitment.java                    # product_fitment relationship table
│
├── dto/
│   ├── request/
│   │   └── VehicleResolutionRequestDTO.java
│   └── response/
│       ├── ApiResponseDTO.java
│       ├── ApiErrorDTO.java
│       ├── VehicleDTO.java
│       ├── VehicleVariantDTO.java
│       ├── AmbiguousVehicleResponseDTO.java
│       ├── ProductResponseDTO.java
│       ├── ProductSummaryDTO.java
│       ├── FitmentResponseDTO.java
│       └── PagedResponseDTO.java
│
├── mapper/
│   ├── VehicleMapper.java
│   ├── ProductMapper.java
│   └── FitmentMapper.java
│
└── exception/
    ├── ResourceNotFoundException.java
    ├── BadRequestException.java
    ├── ConflictException.java
    ├── AmbiguousVehicleException.java
    └── GlobalExceptionHandler.java
```

---

## 3. Database Schema & Tables

All relational tables are managed with Hibernate DDL and indexed for high-volume e-commerce traffic:

| Table Name | Description | Key Indexes & Constraints |
| :--- | :--- | :--- |
| `users` | Customer and Admin accounts | Unique on `email`, index on `role` |
| `refresh_tokens` | Active JWT refresh tokens | Unique on `token`, index on `user_id` |
| `vehicles` | Vehicle definitions (YMM) | Composite index on `(year, make, model)` |
| `products` | Spare parts catalog | Indexes on `sku`, `oem_part_number`, `category`, `active` |
| `product_fitment` | Many-to-Many vehicle compatibility | Composite unique constraint on `(product_id, vehicle_id)` |
| `carts` | User shopping carts | Unique index on `user_id` |
| `cart_items` | Cart line items | Unique composite on `(cart_id, product_id)` |
| `orders` | Master orders | Unique on `order_number`, indexes on `user_id`, `stripe_session_id`, `order_status` |
| `order_items` | Historic line items with purchase price | Index on `order_id` |
| `processed_stripe_events`| Idempotency store for webhook events | Primary key on Stripe `event_id` |

---

## 4. Key Architectural & Business Workflows

### 1. Year-Make-Model (YMM) Fitment Engine
- **Cascading Filter**: UI selects `Year` -> `Make` -> `Model` -> `Submodel` -> `Engine`.
- **Ambiguity Guard**: When a user selects a Year, Make, and Model with multiple trims/engines, the backend raises an `AmbiguousVehicleException` (HTTP 400) returning all conflicting variants so the user can choose the exact trim.
- **Product Compatibility**: Products can be filtered by vehicle ID or by resolved YMM criteria.

### 2. Persistent Cart & Server-Side Price Calculation
- The shopping cart is linked to authenticated users.
- Prices and subtotal calculations are strictly computed on the backend from the database. Client prices are never trusted.
- Stock availability is verified upon every cart addition or quantity modification.

### 3. Inventory Reservation & Stripe Checkout
- During checkout session generation (`POST /api/v1/checkout/create-session`):
  1. The cart items are verified.
  2. Each product is locked using `ProductRepository.findByIdForUpdate` (`PESSIMISTIC_WRITE`).
  3. Stock quantities are decremented immediately to prevent overselling.
  4. An order in `PENDING` status (`PaymentStatus.UNPAID`) is created.
  5. A Stripe Hosted Checkout Session is created containing client metadata.
  6. The Stripe Checkout URL and Session ID are returned to the frontend.

### 4. Idempotent Webhook Processing & Stock Restoration
- Endpoint: `POST /api/v1/payments/webhook`
- Handles `checkout.session.completed`:
  - Validates Stripe cryptographic signature (`Stripe-Signature`).
  - Checks `processed_stripe_events` to ignore duplicate events.
  - Updates order status to `PAID`, records payment details, and clears the user's cart.
- Handles `checkout.session.expired`:
  - If a customer abandons checkout, Stripe triggers session expiration.
  - The webhook handler loads the order, acquires pessimistic locks on products, restores the deducted stock quantities, and transitions the order to `CANCELLED`.

### 5. JWT Authentication & Refresh Token Rotation
- Access tokens expire in 15 minutes (`900000 ms`).
- Refresh tokens expire in 7 days (`604800000 ms`).
- Refresh token rotation: Every refresh request invalidates the old token and issues a new pair.
- Token reuse detection: If an already revoked token is used, all tokens belonging to the user are immediately revoked.

---

## 5. Environment Variables & Configuration

Configure via `application.properties` or environment variables:

```properties
# Database Configuration
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/autoparts_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:Vipin@123}

# Hibernate DDL
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.globally_quoted_identifiers=true

# API Base Path
server.servlet.context-path=/api/v1

# Security & JWT
jwt.secret=${JWT_SECRET:404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970}
jwt.access-token-expiration-ms=${JWT_ACCESS_EXPIRATION_MS:900000}
jwt.refresh-token-expiration-ms=${JWT_REFRESH_EXPIRATION_MS:604800000}

# Stripe Configuration
stripe.api-key=${STRIPE_SECRET_KEY:sk_test_placeholder_key}
stripe.webhook.secret=${STRIPE_WEBHOOK_SECRET:whsec_placeholder_secret}

# Frontend Base URL
app.frontend.base-url=${FRONTEND_BASE_URL:http://localhost:3000}
```

---

## 6. How to Build & Run Tests

### Compile and Run All Tests
```powershell
cd backend
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.9-hotspot"
$env:PATH = "C:\Users\vipin\AppData\Local\Programs\apache-maven-3.9.6\bin;$env:JAVA_HOME\bin;" + $env:PATH
mvn clean test
```

**Test Suite Results**:
- **Tests run**: 51
- **Failures**: 0
- **Errors**: 0
- **Skipped**: 0
- **Status**: `BUILD SUCCESS`

### Run the Backend Server
```powershell
cd backend
mvn spring-boot:run
```
The API is accessible at `http://localhost:8080/api/v1`.

### Interactive Swagger UI & OpenAPI Specification
- **Swagger UI**: `http://localhost:8080/api/v1/swagger-ui.html`
- **OpenAPI JSON**: `http://localhost:8080/api/v1/v3/api-docs`

---

## 7. REST API Endpoints Overview

### Public & Customer Endpoints

| Category | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/v1/auth/register` | Register customer account |
| **Auth** | `POST` | `/api/v1/auth/login` | Login and receive JWT access & refresh tokens |
| **Auth** | `POST` | `/api/v1/auth/refresh` | Rotate access & refresh tokens |
| **Auth** | `POST` | `/api/v1/auth/logout` | Revoke active refresh token |
| **User** | `GET` | `/api/v1/users/profile` | Get logged-in user profile (`ROLE_CUSTOMER` / `ROLE_ADMIN`) |
| **User** | `PUT` | `/api/v1/users/profile` | Update profile information |
| **Vehicles** | `GET` | `/api/v1/vehicles/years` | Cascading years list |
| **Vehicles** | `GET` | `/api/v1/vehicles/makes?year={year}` | Cascading makes list |
| **Vehicles** | `GET` | `/api/v1/vehicles/models?year={year}&make={make}` | Cascading models list |
| **Vehicles** | `GET` | `/api/v1/vehicles/variants?...` | Get submodels & engines |
| **Vehicles** | `GET` | `/api/v1/vehicles/resolve?...` | Resolve exact vehicle or return ambiguity details |
| **Products** | `GET` | `/api/v1/products` | Catalog search with pagination & filters |
| **Products** | `GET` | `/api/v1/products/{id}` | Get product details |
| **Products** | `GET` | `/api/v1/products/fitment?vehicleId={id}` | Get parts compatible with vehicle |
| **Fitments** | `GET` | `/api/v1/fitments/check?...` | Check compatibility between part and vehicle |
| **Cart** | `GET` | `/api/v1/cart` | View customer cart with server-calculated totals |
| **Cart** | `POST` | `/api/v1/cart/items` | Add item with stock validation |
| **Cart** | `PUT` | `/api/v1/cart/items/{itemId}` | Update quantity |
| **Cart** | `DELETE`| `/api/v1/cart/items/{itemId}` | Remove item from cart |
| **Cart** | `DELETE`| `/api/v1/cart` | Clear entire cart |
| **Orders** | `GET` | `/api/v1/orders` | Customer order history (paginated) |
| **Orders** | `GET` | `/api/v1/orders/{orderId}` | Order detail by ID |
| **Checkout**| `POST` | `/api/v1/checkout/create-session` | Lock stock & initiate Stripe Checkout |
| **Payments**| `POST` | `/api/v1/payments/webhook` | Stripe webhook listener (signature verified) |

### Admin Endpoints (`ROLE_ADMIN` Required)

| Category | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `GET` | `/api/v1/admin/dashboard/stats` | Key metrics: total revenue, order count, users, low stock parts |
| **Products** | `POST` | `/api/v1/admin/products` | Create catalog product |
| **Products** | `PUT` | `/api/v1/admin/products/{id}` | Update product details |
| **Products** | `PATCH`| `/api/v1/admin/products/{id}/stock` | Update stock level |
| **Products** | `DELETE`| `/api/v1/admin/products/{id}` | Soft delete product |
| **Fitments** | `POST` | `/api/v1/admin/fitments` | Link product to vehicle compatibility |
| **Fitments** | `DELETE`| `/api/v1/admin/fitments` | Remove fitment link |
| **Orders** | `GET` | `/api/v1/admin/orders` | View all customer orders (paginated, status filter) |
| **Orders** | `PATCH`| `/api/v1/admin/orders/{id}/status` | Update fulfillment status (`SHIPPED`, `DELIVERED`, etc.) |
