# 🏪 Store Rating Application

A full-stack web application that allows users to discover stores, submit ratings, and view average ratings. The application includes user authentication, store management, rating functionality, and an admin dashboard for monitoring platform statistics.

---

## 🚀 Features

### 👤 User Features

* User Registration
* Secure Login
* View Available Stores
* Search Stores by Name
* Submit Ratings (1–5 Stars)
* View Average Store Ratings
* Logout

### 🛠️ Admin Features

* Admin Dashboard
* Total Registered Users
* Total Stores
* Total Ratings Submitted
* System Overview

---

## 📸 Screenshots

### Login Page

![Login](screenshots/login.png)

### Register Page

![Register](screenshots/register.png)

### Stores Page

![Stores](screenshots/stores.png)

### Search Functionality

![Search](screenshots/search.png)

### Rating Submission

![Rating](screenshots/rating.png)

### Admin Dashboard

![Dashboard](screenshots/dashboard.png)

### Database Tables

![Database](screenshots/database.png)

---

## 🏗️ Technology Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap
* CSS3

### Backend

* NestJS
* TypeScript
* TypeORM

### Database

* MySQL

---

## 📂 Project Structure

```text
StoreRatingApp
│
├── backend
│   ├── src
│   └── package.json
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── screenshots
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend

npm install

npm run start:dev
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🗄️ Database Setup

Create MySQL database:

```sql
CREATE DATABASE store_rating;
```

Update database configuration in:

```text
backend/src/app.module.ts
```

Example:

```ts
host: 'localhost',
port: 3306,
username: 'root',
password: 'your_password',
database: 'store_rating',
```

---

## 🔗 API Endpoints

### Authentication

```http
POST /auth/register
POST /auth/login
```

### Stores

```http
GET /stores
```

### Ratings

```http
POST /ratings
GET /ratings/average/:storeId
```

### Admin

```http
GET /admin/dashboard
```

---

## ✨ Highlights

* Responsive User Interface
* Role-Based Access (User/Admin)
* Store Search Functionality
* Real-Time Average Rating Display
* MySQL Database Integration
* RESTful APIs using NestJS
* Modern Dashboard UI
* Custom Logo & Favicon

---

## 👨‍💻 Author

**Shubham Mane**

B.Tech Computer Science & Engineering

Aurangabad, Maharashtra

LinkedIn: https://www.linkedin.com/in/shubham-mane-dev/

---

## 📄 License

This project was developed as part of a Full Stack Developer Coding Assignment and is intended for educational and evaluation purposes.
