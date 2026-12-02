# Rathod E-Commerce Platform

A full-stack e-commerce web application with its existing React frontend and a new Express/MongoDB backend migration. The original Django backend and SQLite database are retained in `backend/` until migration and deployment verification are complete.

## 🚀 Overview

The existing React/Redux application remains in `frontend/app/`. A Node.js/Express backend targeting MongoDB is being added in `server/`; the Django/SQLite implementation remains intact in `backend/` for rollback and data export.

The target architecture keeps React/Redux for the user interface and uses Express/Mongoose for API and database operations. Django remains available only as the original backend during the migration.

## ✨ Features

### 🛍️ Shopping

- Browse products
- View product details
- Add products to cart
- Update product quantities
- Remove products from cart
- View cart summary
- Checkout workflow

### 👤 User Features

- User registration
- User login
- User profile
- Authentication
- Order history

### 📦 Order Management

- Create orders
- View order details
- Track order status
- Manage customer orders

### 🔎 Product Management

- Product listing
- Product details
- Product categories
- Product information management
- Product inventory management

### 🧑‍💼 Admin Features

- Manage products
- Manage orders
- Manage users
- Manage inventory

## 🛠️ Technology Stack

### Frontend

- React.js
- JavaScript
- React Router
- Redux
- Redux Thunk
- React Bootstrap
- Axios
- HTML5
- CSS3

### MERN backend (migration target)

- Node.js and Express
- MongoDB and Mongoose
- JWT authentication and bcryptjs password hashing
- Multer image uploads

### Original Backend (retained)

- Python
- Django
- REST APIs

### Original Database (retained)

- SQLite

### Development Tools

- Git
- GitHub
- Visual Studio Code
- Postman

## Project architecture and migration status

```text
Rathod E-Commerce Platform
├── frontend/app/   Existing React/Redux storefront
├── server/         New Express/Mongoose backend
└── backend/        Retained Django backend and SQLite data
```

The current UI provides accounts/JWT login, product listing/details, a browser-persisted cart, COD checkout, order history, product image upload, and admin product/user/order screens. Wishlist and online payments are not present in the existing code and were not added. The new API retains the existing `/api/...` route paths and serializes `_id`, `first_name`, `last_name`, and `isAdmin` fields expected by the React app.

The backend has Mongoose models for users, products, reviews, and orders. Order items and shipping details are embedded in MongoDB orders; legacy IDs and relationships are carried through the migration. Django PBKDF2 hashes remain verifiable and are upgraded to bcryptjs hashes on successful login.

## Run locally

1. Start a local MongoDB service or create an Atlas database.
2. From repository root, copy `server/.env.example` to `server/.env`. Set `MONGODB_URI` and a private `JWT_SECRET`.
3. In PowerShell:

   ```powershell
   Set-Location .\server
   npm.cmd install
   npm.cmd run dev
   ```

   The API listens on `http://localhost:5000`; `GET /health` reports its MongoDB connection state.
4. In a separate PowerShell window:

   ```powershell
   Set-Location .\frontend\app
   Copy-Item .\.env.example .\.env
   npm.cmd start
   ```

This frontend uses Create React App, so its build-time URL variable is `REACT_APP_API_URL` (Vite's `VITE_API_URL` is not read by this existing build setup). The UI/design is unchanged.

## Migrate SQLite data

Keep the original `backend/ecommerce/project/db.sqlite3` unchanged and take a backup before migration. Export only the application tables to a private JSON file; it contains personal data and password hashes, so never commit it:

```powershell
& .\backend\myenv\Scripts\python.exe .\server\scripts\export_sqlite.py `
  --database .\backend\ecommerce\project\db.sqlite3 `
  --output .\server\migration-data.json
Copy-Item .\backend\ecommerce\project\static\images\* .\server\uploads\ -Recurse -Force
Set-Location .\server
node .\scripts\import-sqlite.js .\migration-data.json
```

Set `MONGODB_URI` in `server/.env` before the import. The importer upserts users, products, reviews, and orders by their original Django primary keys, retaining those IDs in API output. It does not delete SQLite or MongoDB records. Check imported counts and image links before switching traffic; securely delete the private export only after confirming the migration.

## Deployment

- **MongoDB Atlas:** configure a database user and network access, and place the connection URI only in Render's `MONGODB_URI` secret.
- **Render:** root directory `server`; build `npm install`; start `npm start`. Configure `NODE_ENV=production`, `MONGODB_URI`, a strong private `JWT_SECRET`, `JWT_EXPIRES_IN`, and `FRONTEND_URL` as the exact Vercel origin. Use a persistent disk mounted at `server/uploads` if uploaded images must survive restarts.
- **Vercel:** root directory `frontend/app`; build `npm run build`; output `build`; set `REACT_APP_API_URL` to the Render API origin.

This session cannot access Render, Vercel, or MongoDB Atlas credentials. Deployment and live end-to-end workflows therefore remain unverified; keep Django/SQLite until those checks pass.
