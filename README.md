# 🛒 Rathod E-Commerce Platform

A full-stack **MERN Stack E-Commerce Web Application** built with MongoDB, Express.js, React.js, and Node.js. The platform provides a complete online shopping experience with user authentication, product management, shopping cart, checkout, Cash on Delivery (COD), and order management.

## 🚀 Live Demo

- **Frontend:** https://rathod-ecommerce-frontend.onrender.com
- **Backend API:** https://rathod-ecommerce-api.onrender.com
- **GitHub Repository:** https://github.com/ajayrathodddd/rathod-ecommerce-platform

## ✨ Features

### 🛍️ Shopping Experience
- Browse and explore available products.
- View detailed product information.
- Add products to the shopping cart.
- Update product quantities.
- Remove products from the cart.
- View subtotal, shipping charges, tax, and total price.
- Responsive shopping interface.

### 👤 User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- User profile management.
- Protected routes and authorization.
- User order history.

### 📦 Order Management
- Create and place customer orders.
- Cash on Delivery (COD) payment method.
- Shipping address management.
- Order details and order history.
- Order status management.

### 🛠️ Product Management
- Product listing and details.
- Product categories.
- Product image uploads.
- Product inventory management.
- Product information management.

### 🧑‍💼 Admin Dashboard
- Manage products.
- Manage customer orders.
- Manage users.
- Update order status.
- Manage product inventory.

## 🧰 Technology Stack

### Frontend
- React.js
- JavaScript
- Redux
- Redux Thunk
- React Router
- React Bootstrap
- Axios
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- RESTful APIs
- JWT Authentication
- bcryptjs
- Multer

### Database
- MongoDB
- Mongoose
- MongoDB Atlas

### Deployment & Development Tools
- Render
- Git
- GitHub
- Visual Studio Code
- Postman

## 🏗️ MERN Stack Architecture

This application follows the MERN architecture:

- **MongoDB:** Stores users, products, reviews, and orders.
- **Express.js:** Handles backend APIs, authentication, and business logic.
- **React.js:** Provides the interactive frontend shopping interface.
- **Node.js:** Runs the backend server and API services.

```text
Rathod-Ecommerce-Platform/
│
├── frontend/
│   └── app/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── screens/
│       │   ├── actions/
│       │   ├── reducers/
│       │   └── constants/
│       └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── backend/
│   └── Original Django backend (migration backup)
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ajayrathodddd/rathod-ecommerce-platform.git
cd rathod-ecommerce-platform
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_private_jwt_secret
JWT_EXPIRES_IN=5d
FRONTEND_URL=http://localhost:3000
MAX_UPLOAD_SIZE_MB=5
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/health
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend/app
npm install
```

Create a `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start the React frontend:

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## ☁️ Deployment

The application is deployed using Render and MongoDB Atlas.

- **Frontend:** React application hosted on Render Static Site.
- **Backend:** Node.js and Express API hosted on Render Web Service.
- **Database:** MongoDB Atlas cloud database.

Production environment variables are configured separately in Render.

## 🔐 Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes.
- Role-based admin authorization.
- Environment variables for sensitive configuration.
- MongoDB database integration.

## 🚧 Future Improvements

- Online payment gateway integration.
- Wishlist functionality.
- Product search and advanced filtering.
- Product reviews and ratings.
- Email notifications.
- Enhanced analytics dashboard.

## 👨‍💻 Developer

**Ajay Rathod**

Computer Science Engineering Student | Full-Stack Developer

- GitHub: https://github.com/ajayrathodddd
- LinkedIn: https://linkedin.com/in/ajay-rathod-b64467413/
- Portfolio: https://ajay-rathod-portfolio-341e.vercel.app/

---

⭐ If you like this project, consider giving the repository a star!

**Built with ❤️ using the MERN Stack.**
