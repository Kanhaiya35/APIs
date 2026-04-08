# 🚀 Birth Records Management System (MERN Stack)

## 📌 Project Overview

This project is a **Secure RESTful API-based web application** built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.

It allows users to **store and retrieve birth details** of family and friends, including:

* Name
* Birth Date
* Birth Place

The system is secured using **JWT Authentication**, ensuring that only authorized users can access the APIs.

---

## 🎯 Features

* 🔐 JWT-based Authentication (Login system)
* 📊 RESTful API design
* 🔍 Search by Name
* 📍 Filter by Birth Place
* 📅 Filter by Date
* 🗓 Filter by Birth Month
* ☁️ Cloud Database (MongoDB Atlas)
* ⚡ Fast and responsive React UI

---

## 🏗 Tech Stack

### Frontend

* React.js
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Security

* JSON Web Token (JWT)

---

## 📁 Project Structure

```
mern-birth-api
 ┣ backend
 ┃ ┣ models
 ┃ ┣ routes
 ┃ ┣ middleware
 ┃ ┗ server.js
 ┣ frontend
 ┃ ┣ src
 ┃ ┗ App.js
```

---

## ⚙️ Installation & Setup

### 🔹 1. Clone Repository

```
git clone https://github.com/your-username/mern-birth-api.git
cd mern-birth-api
```

---

### 🔹 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=your_secret_key
```

Run backend:

```
node server.js
```

---

### 🔹 3. Frontend Setup

```
cd frontend
npm install
npm start
```

---

## 🌐 API Endpoints

### 🔑 Authentication

* `POST /auth/login` → Generate JWT token

### 📌 Birth APIs

* `GET /api/birthdate?name=John`
* `GET /api/birthplace?name=John`
* `GET /api/names?place=Mumbai`
* `GET /api/names?date=YYYY-MM-DD`
* `GET /api/names?month=MM`

---

## 🔐 Security Implementation

* JWT Authentication for protected routes
* Token-based access control
* Input validation to prevent invalid queries

---

## 🧪 Testing

Use **Postman** or frontend UI:

1. Login to get token
2. Add token in header:

```
Authorization: Bearer <token>
```

3. Call APIs

---

## ☁️ Deployment (Optional)

* Backend: Render / AWS EC2
* Database: MongoDB Atlas
* Frontend: Netlify / Vercel

---

## 🎯 Learning Outcomes

* Built secure REST APIs
* Implemented JWT authentication
* Integrated MongoDB Atlas cloud database
* Developed full-stack MERN application
* Understood API security and filtering techniques

---

## 👨‍💻 Author

**Kanhaiya Dharmraj Parihar**
B.Tech (CTIS) | Cloud & Full Stack Developer

---

## ⭐ Future Enhancements

* Add user registration system
* Improve UI (dashboard design)
* Add Swagger API documentation
* Deploy full project on cloud

---

## 📌 Conclusion

This project demonstrates strong understanding of **full-stack development, API design, and security implementation**, making it suitable for internships and technical interviews.

---
