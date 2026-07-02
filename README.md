# 🛍️ IntelliShop — Full Stack MERN E-Commerce Website

A complete, production-ready e-commerce application built with **MongoDB, Express.js, React, Node.js (MERN Stack)**.

---

## 🚀 Features

### Customer Features
- 🏠 **Homepage** — Hero banner, featured products, category browsing
- 🔍 **Product Listing** — Search, filter by category, sort by price/rating/newest
- 📦 **Product Detail** — Image gallery, add to cart, quantity selector, customer reviews
- 🛒 **Shopping Cart** — Add/remove items, update quantities, persistent storage
- ✅ **Checkout** — 3-step: Shipping → Payment → Review
- 📋 **Order History** — Track order status with visual stepper
- 👤 **User Profile** — Update personal info and password

### Admin Features
- 📊 **Dashboard** — Revenue, orders, users, top products stats
- 📦 **Product Management** — Create, edit, delete products with image URLs
- 🛒 **Order Management** — View all orders, update order status
- 👥 **User Management** — View and delete users

### Technical Features
- 🔐 JWT Authentication with protected routes
- 🔑 bcrypt password hashing
- 📱 Responsive design
- 🔔 Toast notifications
- ⭐ Product reviews & ratings
- 💾 Cart persistence in localStorage

---

## 📁 Project Structure

```
ecommerce/
├── backend/                  # Node.js + Express API
│   ├── models/
│   │   ├── User.js           # User schema
│   │   ├── Product.js        # Product schema with reviews
│   │   └── Order.js          # Order schema
│   ├── routes/
│   │   ├── auth.js           # Register, login, profile
│   │   ├── products.js       # CRUD + reviews + filters
│   │   ├── orders.js         # Create, track, admin manage
│   │   └── admin.js          # Stats, user management
│   ├── middleware/
│   │   └── auth.js           # JWT protect + admin guard
│   ├── server.js             # Express app entry point
│   ├── seed.js               # Database seeder
│   └── .env.example          # Environment variables
│
└── frontend/                 # React.js SPA
    └── src/
        ├── context/
        │   ├── AuthContext.js # User auth state
        │   └── CartContext.js # Cart state
        ├── utils/
        │   └── api.js         # Axios API calls
        ├── components/
        │   ├── Navbar.js
        │   ├── Footer.js
        │   └── ProductCard.js
        └── pages/
            ├── Home.js
            ├── Products.js
            ├── ProductDetail.js
            ├── Cart.js
            ├── Checkout.js
            ├── Login.js
            ├── Register.js
            ├── Profile.js
            ├── Orders.js
            ├── OrderDetail.js
            └── admin/
                ├── Dashboard.js
                ├── Products.js
                ├── Orders.js
                └── Users.js
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone / Download the project

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env and add your MONGO_URI and JWT_SECRET

# Seed the database with sample data
node seed.js

# Start the server
npm run dev  # or npm start for production
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

The frontend runs on **http://localhost:3000** and proxies API requests to **http://localhost:5000**

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile (protected) |
| PUT | /api/auth/profile | Update profile (protected) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all (with filters) |
| GET | /api/products/:id | Get single product |
| GET | /api/products/featured | Featured products |
| GET | /api/products/categories | All categories |
| POST | /api/products/:id/reviews | Add review (protected) |
| POST | /api/products | Create (admin) |
| PUT | /api/products/:id | Update (admin) |
| DELETE | /api/products/:id | Delete (admin) |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Place order (protected) |
| GET | /api/orders/my | My orders (protected) |
| GET | /api/orders/:id | Order detail (protected) |
| GET | /api/orders | All orders (admin) |
| PUT | /api/orders/:id/status | Update status (admin) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/stats | Dashboard stats (admin) |
| GET | /api/admin/users | All users (admin) |
| DELETE | /api/admin/users/:id | Delete user (admin) |

---

## 👤 Demo Credentials

After running `node seed.js`:

**Admin Account:**
- Email: `admin@intellishop.com`
- Password: `admin123`

**Customer Account:**
- Email: `divyam@example.com`
- Password: `user123`

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Custom CSS with CSS Variables |
| State | React Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT + bcryptjs |
| Notifications | React Toastify |

---

## 🚀 Deploy to Production

### Backend (Railway / Render / Heroku)
1. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`
2. Deploy the `backend/` folder

### Frontend (Vercel / Netlify)
1. Update `package.json` proxy or set `REACT_APP_API_URL` environment variable
2. Deploy the `frontend/` folder
3. Update `frontend/src/utils/api.js` base URL for production

---

*Built by Divyam using MERN Stack*
