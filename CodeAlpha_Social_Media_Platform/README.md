# 🌟 Lumio – Mini Social Media Platform

Lumio is a full-stack mini social media web application built as part of an internship task. It allows users to create accounts, share posts, interact through likes and comments, and view personalized profiles in a modern dark-themed interface.

---

## 🚀 Features

- User Authentication (Register & Login using JWT)
- Secure Protected Routes
- Create and View Posts
- Like and Unlike Posts
- Comment System
- User Profile Page
- Dynamic Avatar & Username
- MongoDB Database Integration
- Responsive Dark Premium UI
- Logout Functionality

---

## 🛠 Tech Stack

### Frontend
- HTML
- CSS
- JavaScript (Vanilla JS)

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- JSON Web Tokens (JWT)
- bcrypt.js

---

## 📂 Project Structure

Lumio/
│
├── client/
│ ├── index.html
│ ├── profile.html
│ ├── login.html
│ ├── register.html
│ ├── style.css
│ ├── app.js
│ ├── auth.js
│ └── profile.js
│
├── server/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── server.js
│ └── .env
│
└── README.md

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/lumio.git
cd lumio
2. Install Backend Dependencies
cd server
npm install
3. Configure Environment Variables
Create a .env file inside the server folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
4. Start the Server
node server.js
or

npm start
Server will run on:

http://localhost:5000
5. Run Frontend
Open client/login.html in your browser
(or use Live Server in VS Code)

##🧪 How to Use
Register a new account

Login with your credentials

Create posts from the feed

Like and comment on posts

Click avatar to view profile

Logout when done

##📈 Future Improvements

Follow / Unfollow System

Edit Profile

Post Deletion

Image Upload

Notifications

Real-time Chat

##👨‍💻 Developer

Shreyash Arvind Kale

Built as part of internship task submission.