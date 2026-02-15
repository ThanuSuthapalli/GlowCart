# Implementation Plan: Cosmetics E-commerce

Based on the `cosmetics_ecommerce_prd.docx`, this plan outlines the steps to transform the current UI prototype into a fully functional multi-store e-commerce application.

## 1. Project Scope & Architecture
- **Goal**: Multi-store cosmetic e-commerce system.
- **Users**: Customers, Store Admins, Super Admin (Pseudo?).
- **Tech Stack**: Next.js (App Router), Tailwind CSS, Shadcn UI.
- **Backend**: Node.js + Express (Separate Server).
- **Database**: MySQL (via XAMPP).

## 2. Gap Analysis
| Feature | Current State | Required State |
| :--- | :--- | :--- |
| **Authentication** | Basic UI (Login/Signup pages) | Express Middleware (JWT) + MySQL Users Table |
| **Database** | `mockData.ts` | MySQL Database (XAMPP) |
| **Admin Dashboard** | UI Skeleton | Connected to Express API |
| **Cart/Checkout** | Context-based (Local) | Persistent Cart in MySQL |
| **Multi-store** | Single store UI | Express Routes & Database Relations |

## 3. Implementation Steps

### Phase 1: Core Infrastructure (Backend Setup)
- [ ] Initialize `backend` directory (Node.js + Express).
- [ ] Set up MySQL connection (using `sequelize` or `mysql2`).
- [ ] Design Schema (MySQL Tables):
  - `Users` (Admin, Customer)
  - `Stores`
  - `Products` (linked to Store)
  - `Orders` & `OrderItems`
  - `Reviews`
- [ ] Implement Authentication API (Login/Register with JWT).

### Phase 2: Admin Dashboard (`/admin`)
- [ ] Create Admin Layout (`app/admin/layout.tsx`).
- [ ] Implement Dashboard Overview (Charts for Revenue, Orders).
- [ ] Product Management (CRUD).
- [ ] Order Management.

### Phase 3: Store & Product Features
- [ ] Update `app/shop` to fetch from DB.
- [ ] Implement Product Details with real data.
- [ ] Implement Cart persistance.

### Phase 4: User Features
- [ ] User Profile (`/account`).
- [ ] Order History.
- [ ] Wishlist to DB.

## 4. Immediate Next Steps (Proposed "Changes if Needed")
Since the current project is UI-focused, I will start by **implementing the missing Admin Dashboard UI** to match the PRD requirements, while keeping it compatible with the existing mock data for now. This ensures progress without forcing a specific DB decision immediately.

1.  **Create Admin Layout**: Scaffolding for `/admin`.
2.  **Add Admin Dashboard Page**: Visualizing "Pseudo Admin" stats.
3.  **Refine Authentication UI**: Ensure Login/Signup pages are ready for integration.
