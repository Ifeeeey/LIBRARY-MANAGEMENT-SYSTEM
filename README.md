# LIBRARY-MANAGEMENT-SYSTEM
TS ACADEMY ASSIGNMENT
# School Library Management API

A RESTful API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for managing a school library system.

This project supports the management of:

* Authors
* Books
* Students
* Library Attendants
* Book Borrowing & Returns
* Pagination & Search
* Overdue Book Checks
---

## Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB**
* **Mongoose**
* **dotenv**

---

## Project Structure

```bash
library-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authorController.js
│   ├── bookController.js
│   ├── studentController.js
│   └── attendantController.js
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── Author.js
│   ├── Book.js
│   ├── Student.js
│   └── LibraryAttendant.js
│
├── routes/
│   ├── authorRoutes.js
│   ├── bookRoutes.js
│   ├── studentRoutes.js
│   └── attendantRoutes.js
│
├── .env
├── server.js
└── README.md
```

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/library-system.git
cd library-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a `.env` file in the root directory and add:

```env
MONGO_URI=mongodb://127.0.0.1:27017/libraryDB
PORT=5000
JWT_SECRET=librarysystemsupersecret2026
```

### 4. Start the Server

```bash
npm run dev
```

or

```bash
npx nodemon server.js
```

Server runs on:

```text
http://localhost:5000
```

---

## API Endpoints

---

### Author Endpoints

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| POST   | `/authors`     | Create author     |
| GET    | `/authors`     | Get all authors   |
| GET    | `/authors/:id` | Get single author |
| PUT    | `/authors/:id` | Update author     |
| DELETE | `/authors/:id` | Delete author     |

---

### Student Endpoints

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| POST   | `/students`     | Create student     |
| GET    | `/students`     | Get all students   |
| GET    | `/students/:id` | Get single student |

---

### Library Attendant Endpoints

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| POST   | `/attendants`       | Create attendant   |
| POST   | `/attendants/login` | Login attendant    |
| GET    | `/attendants`       | Get all attendants |

---

### Book Endpoints

| Method | Endpoint     | Description   |
| ------ | ------------ | ------------- |
| POST   | `/books`     | Create book   |
| GET    | `/books`     | Get all books |
| GET    | `/books/:id` | Get one book  |
| PUT    | `/books/:id` | Update book   |
| DELETE | `/books/:id` | Delete book   |

---

### Borrowing & Returning

| Method | Endpoint            | Description |
| ------ | ------------------- | ----------- |
| POST   | `/books/:id/borrow` | Borrow book |
| POST   | `/books/:id/return` | Return book |

> Note: Borrow and return routes are protected with JWT authentication.

---

### Advanced Features

| Method | Endpoint                | Description           |
| ------ | ----------------------- | --------------------- |
| GET    | `/books?page=1&limit=5` | Pagination            |
| GET    | `/books?search=math`    | Search books by title |
| GET    | `/books/overdue/list`   | Get overdue books     |

---

## Request Examples

### Create Author

```json
{
  "name": "Wole Soyinka",
  "bio": "Nigerian playwright and poet"
}
```

---

### Create Student

```json
{
  "name": "Abigail",
  "email": "abigail@example.com",
  "studentId": "STU001"
}
```

---

### Create Attendant

```json
{
  "name": "John Doe",
  "staffId": "STAFF001",
  "password": "password123"
}
```

---

### Create Book

```json
{
  "title": "Mathematics for Beginners",
  "isbn": "ISBN001",
  "authors": ["AUTHOR_ID_HERE"]
}
```

---

### Borrow Book

```json
{
  "studentId": "STUDENT_ID_HERE",
  "attendantId": "ATTENDANT_ID_HERE",
  "returnDate": "2026-04-10"
}
```

---

## Authentication

Login an attendant:

```text
POST /attendants/login
```

Request body:

```json
{
  "staffId": "STAFF001",
  "password": "password123"
}
```

Response:

```json
```


```

---

## Features Implemented

* Full CRUD operations
* Relationships using Mongoose population
* Book borrowing and return logic
* Password hashing with bcryptjs
* Pagination
* Search functionality
* Overdue book checks
* Clean MVC architecture

---

## Author

Built by **Abigail Ifeoluwa**
Backend Development Assignment – TSA Academy Phoenix Cohort
