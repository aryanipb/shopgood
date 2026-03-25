# ShopGood

ShopGood is a full-stack ecommerce MVP built to demonstrate how I approach product thinking, system design, user experience, backend architecture, and practical execution across a modern web stack.

The project is inspired by large-scale online shopping platforms and focuses on the flows that matter most in a real-world commerce product: browsing, product discovery, authentication, cart and wishlist handling, checkout, orders, account management, and admin-side catalog operations.

It is intentionally built as a 3-tier client-server application:

- Frontend server
- Backend server
- Database server

This repository is the result of building a usable commerce MVP from scratch with an emphasis on clear structure, pragmatic engineering, and deployable architecture rather than just visual mockups.

## Why I Built This

I built ShopGood to showcase end-to-end product engineering skills in one project:

- designing a multi-tier application architecture
- building a modern React frontend
- designing and implementing a REST API
- structuring backend business logic cleanly
- integrating MongoDB-ready persistence
- balancing MVP speed with maintainable code
- thinking from both customer and admin perspectives

The goal was not to create a toy storefront. The goal was to build something that feels like a credible ecommerce product foundation.

## What The Product Includes

### Customer-facing features

- landing page with featured products
- searchable and filterable catalog
- product detail pages
- account registration and login
- persistent session bootstrap
- cart management
- wishlist management
- checkout flow with shipping address
- checkout success flow
- order history
- order detail page
- profile and saved address management

### Admin features

- admin login
- admin dashboard
- catalog visibility
- product creation
- product editing
- product deletion
- order status updates
- user and order overview

### Engineering features

- 3-tier architecture
- frontend and backend split into separate apps
- MongoDB-ready models and persistence flow
- in-memory fallback behavior for local/demo operation
- reusable validation layer
- centralized API error handling
- backend automated tests
- deployment runbook
- project log tracking architecture, decisions, and progress

## Tech Stack

### Frontend

- React
- Vite
- React Router
- CSS

### Backend

- Node.js
- Express
- REST API design
- JWT authentication
- bcrypt

### Database

- MongoDB
- Mongoose

### Tooling

- npm workspaces
- Nix development shell
- Node built-in test runner

## Architecture

ShopGood follows a simple 3-server model:

1. Frontend server
   Serves the React application and handles client-side routing and UI.

2. Backend server
   Exposes REST endpoints for authentication, catalog, cart, wishlist, checkout, orders, profile, and admin workflows.

3. Database server
   Stores persistent data through MongoDB and Mongoose models when connected.

The codebase is organized as a monorepo:

- `apps/web` for the frontend application
- `apps/api` for the backend API
- `packages/*` reserved for shared internal packages/config as the project grows

## How I Structured The Project

### Frontend approach

The frontend is designed around user flows instead of disconnected pages. I focused on:

- clear routing
- predictable API service wrappers
- session persistence
- practical admin/customer separation
- simple but scalable component structure

### Backend approach

The backend is organized into:

- routes
- controllers
- services
- middleware
- models
- validation and utility layers

This separation keeps request handling, business logic, persistence logic, and error handling from getting mixed together.

### Persistence strategy

For MVP speed, I used a mixed persistence strategy:

- MongoDB-backed storage where available
- deterministic in-memory fallback for local/demo use when MongoDB is unavailable

This let me keep the application usable immediately while still building toward a realistic backend architecture.

## Key API Areas

- `/api/auth`
- `/api/products`
- `/api/cart`
- `/api/orders`
- `/api/users`
- `/api/admin`
- `/api/health`

## Demo Accounts

### Customer account

- Email: `demo@shopgood.app`
- Password: `demo12345`

### Admin account

- Email: `admin@shopgood.app`
- Password: `demo12345`

## Local Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd shopgood
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment files

```bash
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
```

### 4. Optional: connect MongoDB

If you want database-backed persistence, update `apps/api/.env`:

```bash
MONGODB_URI=<your-mongodb-uri>
```

You can use:

- local MongoDB
- MongoDB Atlas free tier

### 5. Optional: seed demo data into MongoDB

```bash
npm --workspace apps/api run seed
```

## How To Run The Project

Start the backend:

```bash
npm run dev:api
```

In another terminal, start the frontend:

```bash
npm run dev:web
```

Open:

```text
http://localhost:5173
```

## How To Test The Project End To End

This is the recommended flow for anyone evaluating the project.

### 1. Verify the codebase first

```bash
npm run test:api
npm run build:api
npm run build:web
```

### 2. Check the backend is alive

Open:

```text
http://localhost:4000/api/health
```

You can also test:

```text
http://localhost:4000/api/products
```

### 3. Test the storefront

- open the home page
- open a featured product
- browse the catalog
- search products
- filter by category
- sort results

### 4. Test customer flows

- log in with the demo customer account
- add products to cart
- add/remove wishlist items
- update cart quantities
- remove cart items
- save a shipping address in the account page
- place an order
- verify the checkout success page
- open order history
- open order detail

### 5. Test registration flow

- create a new customer account
- confirm login succeeds
- refresh the page
- confirm session bootstrap still works

### 6. Test admin flows

- log in with the admin account
- open the admin dashboard
- create a product
- edit the product
- delete the product
- update an order status

## Important Notes For Evaluators

- This project is an MVP, not a production launch candidate.
- Real payment processing is intentionally not integrated; checkout is simulated.
- The architecture is production-oriented, but some persistence paths still support fallback mode for easier local/demo usage.
- The project is designed to show practical full-stack capability, not just UI assembly.

## Repository Files Worth Reviewing

- `apps/web` for the frontend implementation
- `apps/api` for the backend API and business logic
- `DEPLOYMENT.md` for deployment and operations guidance
- `PROJECT_LOG.txt` for tracked engineering decisions, progress, and scope changes

## Deployment Notes

A deployment runbook is included in:

- [DEPLOYMENT.md](./DEPLOYMENT.md)

It covers:

- frontend hosting
- backend hosting
- MongoDB setup
- environment variables
- seeding
- release checklist

## Closing Summary

ShopGood demonstrates how I build a product across the full stack:

- translating an idea into a structured system
- making practical engineering tradeoffs
- building both customer and admin workflows
- organizing code for iteration
- delivering a usable product, not just isolated features

If you are reviewing this project for hiring, freelance, collaboration, or incubation, the best way to evaluate it is to run it locally and walk through the testing checklist above.
