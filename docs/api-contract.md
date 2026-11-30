# API Contract Documentation — Phase 4: Authentication & Shopping Cart

This document outlines the API contracts connecting the React Vite frontend with the Spring Boot 3 backend for Customer Authentication and Persistent Shopping Cart.

---

## 1. Authentication Endpoints

Base URL: `/api/v1`

### 1.1 Customer Registration
- **Endpoint**: `POST /api/v1/auth/register`
- **Security**: Public (`permitAll`)
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "fullName": "Jane Mechanic",
  "email": "jane@example.com",
  "password": "Password123!",
  "phone": "+1 (555) 234-5678"
}
```
- **Validation**:
  - `fullName`: Required (min 2 characters)
  - `email`: Required, valid email format
  - `password`: Required, min 8 characters with at least one letter and one number
  - `phone`: Optional string
- **Success Response** (`201 CREATED`):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "4a71...",
    "tokenType": "Bearer",
    "expiresIn": 900
  },
  "timestamp": "2026-11-21T17:30:00"
}
```
- **Error Responses**:
  - `400 BAD_REQUEST`: Validation errors (e.g. password < 8 characters)
  - `409 CONFLICT`: Duplicate email registration

---

### 1.2 Customer Login
- **Endpoint**: `POST /api/v1/auth/login`
- **Security**: Public (`permitAll`)
- **Request Body**:
```json
{
  "email": "jane@example.com",
  "password": "Password123!"
}
```
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "4a71...",
    "tokenType": "Bearer",
    "expiresIn": 900
  },
  "timestamp": "2026-11-21T17:30:00"
}
```
- **Error Responses**:
  - `400 BAD_REQUEST`: Invalid credentials or disabled user account

---

### 1.3 Token Refresh
- **Endpoint**: `POST /api/v1/auth/refresh`
- **Security**: Public (`permitAll`)
- **Request Body**:
```json
{
  "refreshToken": "4a71..."
}
```
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "8b92...",
    "tokenType": "Bearer",
    "expiresIn": 900
  },
  "timestamp": "2026-11-21T17:30:00"
}
```
- **Error Responses**:
  - `400 BAD_REQUEST`: Invalid, expired, or revoked refresh token (triggers token reuse revocation).

---

### 1.4 Logout
- **Endpoint**: `POST /api/v1/auth/logout`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Logged out successfully",
  "data": null,
  "timestamp": "2026-11-21T17:30:00"
}
```
- **Behavior**: Backend revokes all active refresh tokens in the database for the authenticated user ID. Client cleans up in-memory access token, sessionStorage, and React Query caches.

---

### 1.5 Customer Profile
- **Endpoint**: `GET /api/v1/users/profile`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "fullName": "Jane Mechanic",
    "email": "jane@example.com",
    "phone": "+1 (555) 234-5678",
    "role": "CUSTOMER"
  },
  "timestamp": "2026-11-21T17:30:00"
}
```

---

## 2. Shopping Cart Endpoints

Base URL: `/api/v1/cart`  
All cart endpoints require authenticated access via `Bearer <accessToken>`.

### 2.1 Get Current User Cart
- **Endpoint**: `GET /api/v1/cart`
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "items": [
      {
        "id": 10,
        "productId": 101,
        "sku": "BRK-BREM-001",
        "productName": "Brembo Ceramic Front Brake Pads",
        "imageUrl": "https://example.com/pad.jpg",
        "unitPrice": 64.99,
        "quantity": 2,
        "itemSubtotal": 129.98
      }
    ],
    "totalItems": 2,
    "subtotal": 129.98
  },
  "timestamp": "2026-11-21T17:30:00"
}
```

---

### 2.2 Add Item to Cart
- **Endpoint**: `POST /api/v1/cart/items`
- **Request Body**:
```json
{
  "productId": 101,
  "quantity": 1
}
```
- **Success Response** (`200 OK`): Returns updated `CartResponseDTO`.
- **Error Responses**:
  - `400 BAD_REQUEST`: Insufficient stock, inactive product, or invalid quantity.

---

### 2.3 Update Item Quantity
- **Endpoint**: `PUT /api/v1/cart/items/{itemId}`
- **Request Body**:
```json
{
  "quantity": 3
}
```
- **Success Response** (`200 OK`): Returns updated `CartResponseDTO`.

---

### 2.4 Remove Item from Cart
- **Endpoint**: `DELETE /api/v1/cart/items/{itemId}`
- **Success Response** (`200 OK`): Returns updated `CartResponseDTO`.

---

### 2.5 Clear Entire Cart
- **Endpoint**: `DELETE /api/v1/cart`
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Cart cleared successfully",
  "data": null,
  "timestamp": "2026-11-21T17:30:00"
}
```

---

## 3. Frontend Authentication & Token Security Architecture

1. **In-Memory Storage for Access Tokens**:
   - Short-lived JWT access tokens (15-min expiration) are held strictly in memory in Zustand `useAuthStore`.
   - Never written to `localStorage`.
2. **Tab-Scoped Session Storage for Refresh Tokens**:
   - Long-lived refresh token rotation uses `sessionStorage`, avoiding insecure long-term `localStorage` persistence.
3. **Mutex Concurrency Queue in Axios**:
   - If multiple HTTP requests encounter an expired access token simultaneously (401), only a single refresh request is sent to `POST /api/v1/auth/refresh`.
   - All other requests are queued until the new token is acquired, then retried automatically.
4. **Guards & Cache Management**:
   - `ProtectedRoute` checks session initialization state before evaluating authentication, preventing premature redirects to `/login`.
   - On `logout()`, `queryClient.clear()` ensures no private customer cart or profile data lingers in client memory.


---

## 4. Checkout & Stripe Payment Integration

Base URL: `/api/v1`

### 4.1 Create Checkout Session
- **Endpoint**: `POST /api/v1/checkout/session`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "shippingAddress": {
    "fullName": "Jane Mechanic",
    "phone": "+1 555 123 4567",
    "streetAddress": "123 Auto Lane, Suite 4",
    "city": "Detroit",
    "state": "MI",
    "postalCode": "48201",
    "country": "United States"
  },
  "billingAddress": {
    "fullName": "Jane Mechanic",
    "phone": "+1 555 123 4567",
    "streetAddress": "123 Auto Lane, Suite 4",
    "city": "Detroit",
    "state": "MI",
    "postalCode": "48201",
    "country": "United States"
  }
}
```
- **Backend Flow**:
  1. Verifies customer session.
  2. Fetches active cart from MySQL.
  3. Acquires pessimistic lock on each product, validates stock, decrements stock in MySQL.
  4. Calculates authoritative total in Spring Boot.
  5. Creates pending order (`OrderStatus: PENDING`, `PaymentStatus: UNPAID`).
  6. Creates Stripe Hosted Checkout Session.
  7. Attaches `stripeSessionId` and returns hosted session URL.
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Checkout session created successfully",
  "data": {
    "orderId": 12,
    "orderNumber": "ORD-20261122-A1B2C3D4",
    "stripeSessionId": "cs_test_a1b2c3...",
    "checkoutUrl": "https://checkout.stripe.com/c/pay/cs_test_a1b2c3..."
  },
  "timestamp": "2026-11-22T12:00:00"
}
```

---

### 4.2 Customer Order Details Lookup (Payment Verification)
- **Endpoint**: `GET /api/v1/orders/{id}`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 12,
    "orderNumber": "ORD-20261122-A1B2C3D4",
    "totalAmount": 189.99,
    "orderStatus": "PROCESSING",
    "paymentStatus": "PAID",
    "shippingAddress": "Jane Mechanic, Phone: +1 555 123 4567, 123 Auto Lane, Detroit, MI 48201, United States",
    "createdAt": "2026-11-22T12:00:00",
    "items": [
      {
        "id": 1,
        "productId": 10,
        "productName": "High Performance Alternator",
        "sku": "PRD-10",
        "unitPrice": 189.99,
        "quantity": 1,
        "lineTotal": 189.99
      }
    ]
  },
  "timestamp": "2026-11-22T12:01:00"
}
```

---

### 4.3 Stripe Webhook Handling (Backend Dependency)
- **Endpoint**: `POST /api/v1/payments/webhook`
- **Security**: Public with cryptographic HMAC-SHA256 signature verification (`Stripe-Signature` header).
- **Events Processed**:
  - `checkout.session.completed`: Marks order `PAID` / `PROCESSING`, records `paymentIntentId`, and clears the customer's cart in MySQL (`cartService.clearCart(email)`).
  - `checkout.session.expired`: Marks order `FAILED` / `EXPIRED` and restores decremented stock to the catalog.

---

## 5. Phase 6: Customer Profile & Order History

Base URL: `/api/v1`

### 5.1 Get Customer Profile
- **Endpoint**: `GET /api/v1/users/profile`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "id": 1,
    "fullName": "Jane Mechanic",
    "email": "jane@example.com",
    "phone": "+1 (555) 234-5678",
    "role": "ROLE_CUSTOMER"
  },
  "timestamp": "2026-11-22T14:00:00"
}
```

---

### 5.2 Update Customer Profile
- **Endpoint**: `PUT /api/v1/users/profile`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "fullName": "Jane E. Mechanic",
  "phone": "+1 (555) 987-6543"
}
```
- **Validation**:
  - `fullName`: Required, 2-100 characters.
  - `phone`: Optional, valid phone format.
  - *Note*: `email` is immutable by security design and cannot be changed via profile update.
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "fullName": "Jane E. Mechanic",
    "email": "jane@example.com",
    "phone": "+1 (555) 987-6543",
    "role": "ROLE_CUSTOMER"
  },
  "timestamp": "2026-11-22T14:01:00"
}
```

---

### 5.3 Customer Order History Listing
- **Endpoint**: `GET /api/v1/orders`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Query Parameters**:
  - `page`: Page index (0-based, default `0`).
  - `size`: Page size (default `10`).
  - `sortBy`: Field to sort by (default `createdAt`).
  - `sortDirection`: Sort direction (`ASC` or `DESC`, default `DESC`).
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": {
    "content": [
      {
        "id": 12,
        "orderNumber": "ORD-20261122-A1B2C3D4",
        "totalAmount": 189.99,
        "orderStatus": "PROCESSING",
        "paymentStatus": "PAID",
        "shippingAddress": "Jane Mechanic, Phone: +1 555 123 4567, 123 Auto Lane, Detroit, MI 48201, United States",
        "createdAt": "2026-11-22T12:00:00",
        "items": [
          {
            "id": 1,
            "productId": 10,
            "productName": "High Performance Alternator",
            "sku": "PRD-10",
            "unitPrice": 189.99,
            "quantity": 1,
            "lineTotal": 189.99
          }
        ]
      }
    ],
    "pageNumber": 0,
    "pageSize": 10,
    "totalElements": 1,
    "totalPages": 1,
    "isLast": true
  },
  "timestamp": "2026-11-22T14:05:00"
}
```

---

### 5.4 Customer Order Details by ID
- **Endpoint**: `GET /api/v1/orders/{id}`
- **Security**: Authenticated (`Bearer <accessToken>`)
- **Ownership Rule**: The Spring Boot backend enforces `orderRepository.findByIdAndUserId(orderId, authenticatedUser.getId())`. If the order does not belong to the authenticated user, the backend returns `404 NOT FOUND` (`Order not found with id: {id}`).
- **Success Response** (`200 OK`): Returns `ApiResponseDTO<OrderResponseDTO>` with order snapshot details.
- **Error Response** (`404 NOT FOUND`):
```json
{
  "success": false,
  "message": "Order not found with id: 999",
  "timestamp": "2026-11-22T14:06:00"
}
```

---

## 6. Phase 7: Admin Console, Products, Inventory, Fitments & Orders

Base URL: `/api/v1/admin`

All endpoints in this section require `ROLE_ADMIN` authorization (`@PreAuthorize("hasRole('ADMIN')")`).

### 6.1 Admin Dashboard Statistics
- **Endpoint**: `GET /api/v1/admin/dashboard`
- **Security**: Authenticated Admin (`Bearer <accessToken>`, `ROLE_ADMIN`)
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Success",
  "data": {
    "totalUsers": 142,
    "totalProducts": 48,
    "totalOrders": 320,
    "totalRevenue": 54290.50,
    "pendingOrders": 5,
    "lowStockProducts": 3
  },
  "timestamp": "2026-11-22T16:00:00"
}
```

---

### 6.2 Product Catalog Administration
- **Endpoints**:
  - `GET /api/v1/admin/products` — Paginated administrative product catalog (`page`, `size`, `sortBy`, `sortDirection`).
  - `POST /api/v1/admin/products` — Create new spare part component.
  - `PUT /api/v1/admin/products/{id}` — Update technical specifications, price, or description.
  - `DELETE /api/v1/admin/products/{id}` — Soft-deactivates product (`active: false`).
- **Create / Update Request Body** (`AdminProductRequestDTO`):
```json
{
  "sku": "BRK-PAD-001",
  "name": "Front Ceramic Brake Pads Set",
  "description": "High-performance ceramic brake pads with anti-noise shims.",
  "price": 89.99,
  "stockQuantity": 25,
  "oemPartNumber": "58101-2BA10",
  "category": "Braking System",
  "brand": "Brembo",
  "imageUrl": "https://images.example.com/pad.jpg",
  "active": true
}
```

---

### 6.3 Inventory Management & Stock Adjustment
- **Endpoint**: `PATCH /api/v1/admin/products/{id}/stock`
- **Security**: Authenticated Admin (`Bearer <accessToken>`, `ROLE_ADMIN`)
- **Request Body**:
```json
{
  "stockQuantity": 50
}
```
- **Validation**: `stockQuantity` must be a non-negative integer (`>= 0`). Setting quantity to `0` marks the product out of stock.

---

### 6.4 Product-Vehicle Fitment Mapping
- **Endpoints**:
  - `GET /api/v1/admin/products/{productId}/fitments` — Retrieve all vehicle variants mapped to a product.
  - `POST /api/v1/admin/products/{productId}/fitments/{vehicleId}` — Map verified vehicle compatibility.
  - `DELETE /api/v1/admin/products/{productId}/fitments/{vehicleId}` — Detach vehicle compatibility.
- **Rules**:
  - Requires exact vehicle database ID resolved from cascading YMM selection (`year`, `make`, `model`, `submodel`, `engine`).
  - Duplicate mappings return `409 CONFLICT`.

---

### 6.5 Admin Order Fulfillment & Status Updates
- **Endpoints**:
  - `GET /api/v1/admin/orders` — Paginated orders with `orderStatus` and `paymentStatus` filters.
  - `GET /api/v1/admin/orders/{id}` — Detailed order snapshot with line-items, address, and timeline.
  - `PATCH /api/v1/admin/orders/{id}/status` — Update fulfillment status.
- **Status Transition Request Body**:
```json
{
  "orderStatus": "SHIPPED"
}
```
- **Fulfillment & Payment Safety Rules**:
  - Permitted transitions: `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`.
  - Unpaid orders (`paymentStatus != PAID`) cannot be transitioned to `PROCESSING`, `SHIPPED`, or `DELIVERED`.
  - Terminal orders (`DELIVERED`, `CANCELLED`) cannot be modified.
  - Payment status is strictly immutable through fulfillment endpoints; payment state changes originate solely from verified Stripe webhooks.


