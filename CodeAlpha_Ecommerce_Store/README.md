# 🛒 PrimeCart – Full Stack E-Commerce Application

PrimeCart is a full-stack e-commerce web application built using HTML, CSS, JavaScript, Node.js, Express, and MongoDB.  
It provides essential online shopping features such as product browsing, cart management, user authentication, and order tracking.

---

## 🚀 Features

### 👤 User Authentication
- Register & Login system
- JWT-based authentication
- Secure Logout
- User avatar dropdown

### 🛍️ Products
- Product listing
- Product details page
- Real product images
- MongoDB-based storage

### 🛒 Cart System
- Add to cart
- Update quantity
- Remove items
- Auto price calculation

### 📦 Orders
- Order history
- GST (SGST + CGST) calculation
- Delivery charges
- Total billing summary

### 💻 UI/UX
- Clean and responsive design
- Light theme
- Modern navbar
- User dropdown menu

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas

### Tools
- Git & GitHub
- VS Code
- Postman (optional)

---

## 📂 Project Structure

CodeAlpha_Ecommerce_Store/
│
├── frontend/
│ ├── css/
│ ├── js/
│ ├── pages/
│ └── index.html
│
├── backend/
│ ├── models/
│ ├── routes/
│ ├── controllers/
│ ├── server.js
│ └── .env
│
└── README.md

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Shreyash0755/CodeAlpha_Ecommerce_Store.git
2️⃣ Go to Project Folder
cd CodeAlpha_Ecommerce_Store
3️⃣ Install Backend Dependencies
cd backend
npm install
4️⃣ Setup Environment Variables
Create a .env file in backend/

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
5️⃣ Run Backend Server
npm run dev
6️⃣ Open Frontend
Open frontend/index.html in browser
(or use Live Server in VS Code)

##🌐 API Endpoints
Auth
POST /api/auth/register

POST /api/auth/login

Products
GET /api/products

POST /api/products

Orders
POST /api/orders

GET /api/orders/:userId

##🎯 Internship Context

This project is developed as part of the CodeAlpha Full Stack Development Internship.

It demonstrates:

Full-stack development

API integration

Authentication

Database handling

UI/UX design

##📈 Future Improvements

Online payment gateway

Admin dashboard

Product reviews

Wishlist feature

Deployment (Render/Vercel)

##👨‍💻 Developer

Shreyash Kale
Full Stack Developer Intern

📍 Pune, Maharashtra, India
📧 shreyash07kale@gmail.com
