# 🏪 Store Rating Application

A Full Stack Store Rating Platform built using React, NestJS, MySQL, and TypeORM. Users can register, log in, browse stores, search stores, submit ratings, and view average ratings. Administrators can monitor platform statistics through a dedicated dashboard.

---

## 🔗 GitHub Repository

https://github.com/shubhu-io/Store-Rating-App

---

## 🚀 Features

### 👤 User Features

* User Registration
* User Login
* Store Listing
* Search Stores
* Submit Ratings (1–5 Stars)
* View Average Store Ratings
* Logout

### 🛠️ Admin Features

* Admin Dashboard
* Total Users Count
* Total Stores Count
* Total Ratings Count
* System Overview

---

## 📸 Screenshots

### Login Page

<img src="screenshot/login.png" width="900">

### Register Page

<img src="screenshot/register.png" width="900">

### Stores Page

<img src="screenshot/stores.png" width="900">

### Search Functionality

<img src="screenshot/search.png" width="900">

### Rating Submission

<img src="screenshot/rating.png" width="900">

### Admin Dashboard

<img src="screenshot/dashboard.png" width="900">

### Database Tables

<img src="screenshot/databases.png" width="900">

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
│   ├── package.json
│   └── README.md
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── screenshot
│   ├── login.png
│   ├── register.png
│   ├── stores.png
│   ├── search.png
│   ├── rating.png
│   ├── dashboard.png
│   └── databases.png
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/shubhu-io/Store-Rating-App.git
```

### Backend Setup

```bash
cd backend

npm install

npm run start:dev
```

Backend runs on:

```text
http://localhost:5500
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🗄️ Database Setup

Create MySQL Database:

```sql
CREATE DATABASE store_rating;
```

Update database configuration in:

```text
backend/src/app.module.ts
```

Example:

```typescript
TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'your_password',
  database: 'store_rating',
  synchronize: true,
  autoLoadEntities: true,
})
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

* Responsive UI Design
* Store Search Functionality
* Rating System (1–5 Stars)
* Average Rating Calculation
* MySQL Database Integration
* RESTful API Architecture
* Role-Based Access Control
* Admin Dashboard
* Custom Logo & Favicon
* Professional User Interface

---

## 👨‍💻 Author

**Shubham Mane**

B.Tech Computer Science & Engineering

Aurangabad, Maharashtra

LinkedIn:
https://www.linkedin.com/in/shubham-mane-dev/

GitHub:
https://github.com/shubhu-io

---

## 📄 License

This project was developed as part of a Full Stack Developer Coding Assignment and is intended for educational and evaluation purposes.
