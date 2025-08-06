# 📚 MERN Bookstore Application

A full-stack web application that allows users to **publish**, **browse**, and **review** books online. Built with the **MERN stack**: MongoDB, Express.js, React, and Node.js.

---

## 🚀 Project Overview

The MERN Bookstore is a platform for both readers and authors. While anyone can explore and review books, registered users can also **publish**, **edit**, and **manage** their own content.

---

## 🎯 Core Features

### 👥 For Everyone:
- 🔍 Browse all published books without logging in  
- 📘 View detailed book information  
- 📝 Add reviews to any book  
- 📱 Responsive design across devices  

### 🔐 For Registered Users:
- 🛡️ Secure JWT-based authentication  
- 🧑‍💻 Personal dashboard to manage published books  
- ➕ Create / ✏️ Edit / ❌ Delete their own books  
- 🌄 Upload book cover images (stored via Cloudinary)  
- 📧 Email confirmation upon successful publishing  

---

## 🛠️ Tech Stack

### 🔧 Backend:
- ⚙️ Node.js + Express.js – Server & API
- 🗃️ MongoDB + Mongoose – Database & ODM
- 🔐 JWT – User Authentication
- ☁️ Cloudinary – Image storage
- 📩 Nodemailer – Email notifications
- 📦 Multer – File uploads

### 💻 Frontend:
- ⚛️ React – User Interface
- 🌐 React Router – Routing
- 🎨 Tailwind CSS – Styling
- 🔄 Axios – API requests
- 🧠 Context API – State management

---

## 📱 User Journey

1. 🏠 **Discovery**: Visit homepage to explore published books  
2. 📝 **Registration**: Sign up to become an author  
3. 📚 **Publishing**: Add books with cover images and full details  
4. 📬 **Notification**: Receive confirmation email upon publishing  
5. 🛠️ **Management**: Edit or delete books from personal dashboard  
6. 🌟 **Community**: Anyone can leave reviews and feedback on books  

---

## 🔒 Security Features

- 🔑 Password encryption using **bcrypt**
- 🧾 JWT-based secure authentication system
- 🖼️ File upload validation (max **5MB**, images only)
- 🧹 Input validation & sanitization
- 🔐 Protected backend API routes

---
