# Backend REST API Contract & Integration Specification

Base URL: `http://localhost:8080/api/v1`

## 1. Authentication & User Management
- `POST /auth/register` (Register customer) -> `TokenResponseDTO` { accessToken, refreshToken, tokenType, user: { id, fullName, email, role } }
- `POST /auth/login` (Login customer/admin) -> `TokenResponseDTO`
- `POST /auth/refresh` (Rotate refresh token) -> `TokenResponseDTO`
- `POST /auth/logout` (Revoke token) -> `ApiResponseDTO<Void>`
- `GET /users/profile` (Authenticated user profile) -> `UserProfileDTO`
- `PUT /users/profile` (Update user profile) -> `UserProfileDTO`

## 2. Vehicles & YMM Fitment
- `GET /vehicles/years` -> `ApiResponseDTO<number[]>`
- `GET /vehicles/makes?year={year}` -> `ApiResponseDTO<string[]>`
- `GET /vehicles/models?year={year}&make={make}` -> `ApiResponseDTO<string[]>`
- `GET /vehicles/variants?year={year}&make={make}&model={model}` -> `ApiResponseDTO<VehicleVariantDTO[]>`
- `GET /vehicles/resolve?year={year}&make={make}&model={model}&submodel={submodel}&engine={engine}` -> `ApiResponseDTO<VehicleDTO>`

## 3. Products Catalog & Fitment Filtering
- `GET /products?query={q}&category={cat}&brand={b}&minPrice={min}&maxPrice={max}&inStock={bool}&sortBy={col}&sortDirection={asc|desc}&page={p}&size={s}` -> `ApiResponseDTO<PagedResponseDTO<ProductResponseDTO>>`
- `GET /products/{id}` -> `ApiResponseDTO<ProductResponseDTO>`
- `GET /products/fitment?vehicleId={vId}` -> `ApiResponseDTO<PagedResponseDTO<ProductResponseDTO>>`
- `GET /fitments/check?productId={pId}&vehicleId={vId}` -> `ApiResponseDTO<{ productId: number, vehicleId: number, compatible: boolean }>`

> **Category API Dependency Note**: A dedicated endpoint `GET /categories` is proposed for dynamic category aggregation. In the interim, categories are modeled as indexed string attributes on `Product`, and storefront category tiles navigate directly to `/shop?category={slug}` to filter the product catalog.

## 4. Shopping Cart
- `GET /cart` -> `ApiResponseDTO<CartResponseDTO>`
- `POST /cart/items` -> `ApiResponseDTO<CartResponseDTO>` Body: `{ productId: number, quantity: number }`
- `PUT /cart/items/{itemId}` -> `ApiResponseDTO<CartResponseDTO>` Body: `{ quantity: number }`
- `DELETE /cart/items/{itemId}` -> `ApiResponseDTO<CartResponseDTO>`
- `DELETE /cart` -> `ApiResponseDTO<Void>`

## 5. Checkout & Orders
- `POST /checkout/create-session` -> `ApiResponseDTO<CheckoutSessionResponseDTO>` Body: `{ shippingAddress: { ... } }`
- `GET /orders` -> `ApiResponseDTO<PagedResponseDTO<OrderResponseDTO>>`
- `GET /orders/{orderId}` -> `ApiResponseDTO<OrderResponseDTO>`

## 6. Admin APIs (`ROLE_ADMIN`)
- `GET /admin/dashboard/stats` -> `ApiResponseDTO<DashboardStatisticsDTO>`
- `POST /admin/products` -> `ApiResponseDTO<ProductResponseDTO>`
- `PUT /admin/products/{id}` -> `ApiResponseDTO<ProductResponseDTO>`
- `PATCH /admin/products/{id}/stock` -> `ApiResponseDTO<ProductResponseDTO>`
- `DELETE /admin/products/{id}` -> `ApiResponseDTO<Void>`
- `POST /admin/fitments` -> `ApiResponseDTO<FitmentResponseDTO>`
- `DELETE /admin/fitments` -> `ApiResponseDTO<Void>`
- `GET /admin/orders` -> `ApiResponseDTO<PagedResponseDTO<AdminOrderResponseDTO>>`
- `PATCH /admin/orders/{id}/status` -> `ApiResponseDTO<AdminOrderResponseDTO>`
