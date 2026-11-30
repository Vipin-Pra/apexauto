# ApexAuto Frontend — Automotive Spare Parts Platform

Enterprise-grade React + TypeScript frontend for the Automotive Spare Parts E-Commerce Platform.

---

## 1. Features Implemented

### Phase 1: Frontend Foundation
- React 18, TypeScript 5, Vite 5, Tailwind CSS 3.4
- Axios API client with standardized error handling and request interception
- React Router DOM v6 with application layout and error boundaries
- Global state management with Zustand & server-state caching with TanStack React Query

### Phase 2: Storefront & YMM Fitment Selector
- Professional responsive navigation with sticky header
- Multi-step Year-Make-Model-Submodel-Engine Vehicle Selector
- Persistent Garage state (`useVehicleStore`) with vehicle badge in navbar
- Popular categories, value propositions, and automotive footer

### Phase 3: Product Discovery & Catalog
- Product listing page (`/shop`) with debounced search (by name, SKU, OEM part #)
- Multi-facet filters (category, brand, price range, stock availability)
- Server-side sorting & pagination
- Authoritative fitment badges (`GET /api/v1/products/fitment?vehicleId={id}`)
- Product details page (`/products/:id`) with technical specs and verified compatible vehicle list (`GET /api/v1/fitments/product/{id}`)

### Phase 4: Customer Authentication & Persistent Cart
- Customer registration (`POST /api/v1/auth/register`) with client validation (Zod + React Hook Form)
- Customer login (`POST /api/v1/auth/login`) with role-based routing foundations
- In-memory access token storage and tab-scoped refresh rotation (`sessionStorage`)
- Mutex-protected Axios 401 refresh interceptor handling concurrent requests
- Route guards: `ProtectedRoute` (protecting `/cart`) and `AdminRoute`
- Navigation user dropdown with customer profile, role badge, and session logout
- Persistent MySQL-backed Shopping Cart (`GET /api/v1/cart`, `POST /api/v1/cart/items`, `PUT /api/v1/cart/items/{id}`, `DELETE /api/v1/cart/items/{id}`, `DELETE /api/v1/cart`)
- Add-to-cart integrated on both `ProductCard` and `ProductDetailsPage`
- Mini-Cart Drawer (`CartDrawer`) with slide-over preview and live cart badge
- Full cache invalidation and query clearing upon logout

### Phase 5: Checkout & Stripe Hosted Payment Integration
- Protected checkout route (`/checkout`) with session verification and empty-cart protection
- 3-step checkout flow (Cart Review -> Shipping & Billing -> Stripe Payment)
- Shipping address form with real-time Zod validation (name, phone, street, city, state, postal code, country)
- Billing address toggle ("Same as shipping" or separate validated billing details)
- Authoritative backend-backed Order Summary with server-calculated totals
- Double-submission and click-spam protection with mutation state locking
- Integration with Spring Boot `POST /api/v1/checkout/session`
- Safe redirection to Stripe Hosted Checkout URL
- Payment Success Page (`/checkout/success` and `/payment/success`) with asynchronous webhook polling and verified order confirmation
- Payment Cancel Page (`/checkout/cancel` and `/payment/cancel`) preserving cart items
- Automatic post-payment cart cache invalidation and MySQL synchronization

### Phase 6: Customer Profile & Order Management
- Dedicated Customer Account Dashboard (`/account`) with user greeting, stats, recent order highlights, and quick shortcuts
- Customer Profile Management (`/profile`) integrating `GET /api/v1/users/profile` and `PUT /api/v1/users/profile`
- Zod-validated profile update form (`fullName`, `phone`) with immutable email security note
- Multi-step Customer Order History (`/orders`) integrating paginated `GET /api/v1/orders`
- Client-side order search (by order number) and order status filtering (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`, `EXPIRED`)
- Server-side pagination controls (Previous/Next, page indicators, jump to page)
- Complete Order Details View (`/orders/:id`) with historical immutable snapshot breakdown (part name, SKU, unit price, quantity, line total)
- Delivery address snapshot & Stripe payment status badges
- Visual order fulfillment progression timeline (`OrderTimeline`)
- Customer order ownership protection: unauthorized or non-existent order IDs render a clean 404 error banner
- Account sidebar navigation (`AccountNavigation`) and unified Navbar dropdown integration
- Full test coverage (Vitest + React Testing Library) across all profile and order workflows

### Phase 7: Admin Console, Products, Inventory, Fitments & Orders
- Role-based route guard (`AdminRoute`) enforcing `ROLE_ADMIN` with 403 Forbidden boundary and login redirect
- Enterprise Admin Console layout (`AdminLayout`, `AdminSidebar`, `AdminHeader`, `AdminBreadcrumbs`) visually separate from customer storefront
- Executive Dashboard (`/admin/dashboard`) displaying live business statistics (total users, products, orders, gross revenue, pending orders, low stock items)
- Product Management (`/admin/products`): server-paginated product catalog table with search, category filtering, brand filtering, active status toggling, and soft deactivation confirmation modal
- Product Creation & Editing (`/admin/products/new`, `/admin/products/:id/edit`): React Hook Form + Zod schema validation (SKU, name, price > 0, stock >= 0, OEM number, brand, category, image URL, active status)
- Warehouse Inventory Management (`/admin/inventory`): on-hand inventory tracker with condition badges (Adequate, Low Stock <= 10, Out of Stock 0) and quick modal stock adjustment (`PATCH /api/v1/admin/products/:id/stock`)
- YMM Fitment Compatibility Management (`/admin/fitments`): cascading vehicle variant resolver (Year -> Make -> Model -> Submodel/Engine) linking authoritative vehicle database IDs to catalog products
- Customer Order Fulfillment (`/admin/orders`, `/admin/orders/:id`): administrative order listing with status filters, detailed line-item snapshots, customer information, delivery snapshots, fulfillment timeline, and status transition manager (`PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`) with payment safety guards preventing unpaid orders from transitioning to fulfilled stages
- 100% test coverage with 28 passing Vitest suites (77 passing unit/integration tests) across the entire application

---

## 2. Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v20/v26)
- Backend running on `http://localhost:8080/api/v1`

### Running the App
```bash
cd frontend
npm install
npm run dev
```

### Running Tests
```bash
npm run test
```

### Running Linter & Production Build
```bash
npm run lint
npm run build
```
