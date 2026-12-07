# Employee ERP

A full-stack Employee Management System built to simplify employee administration, authentication, and role-based access management.

## 🌐 Live Demo

| Service | URL |
|---|---|
| Frontend | https://employee-erp-nine.vercel.app |
| Backend API | https://employee-erp-api.onrender.com |

## 🔐 Demo Login Credentials

Use the following credentials to explore the administrator dashboard.

| Field | Credentials |
|---|---|
| Role | Super Admin |
| Email | admin@example.com |
| Password | Admin@123 |

**Note:** Demo credentials are provided for evaluation purposes only.

## ✨ Features

### Authentication
- Secure login using JWT authentication.
- Password hashing using bcrypt.
- Protected routes and API endpoints.
- Role-based access control.
- Logout functionality.

### Super Admin
- Access to the administrator dashboard.
- Add new employees.
- View all registered employees.
- Edit employee information.
- Delete employee accounts.
- Manage employee records.

### Employee
- Login using credentials created by the Super Admin.
- Access a personalized employee dashboard.
- View personal profile information.
- Access restricted features based on their role.

## 🛠️ Technology Stack

**Frontend**
- React.js
- React Router DOM
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

**Deployment**
- Vercel – Frontend hosting
- Render – Backend hosting
- MongoDB Atlas – Database

## 🔒 Security Implementation

- Passwords are hashed before storing them in the database.
- JWT is used for authentication.
- Protected middleware validates authentication tokens.
- Role-based authorization restricts access to administrative operations.
- Environment variables are used to manage sensitive configuration.

## 📁 Project Structure

```text
employee-erp/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Local Installation

### 1. Clone the Repository

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL](https://github.com/jithin045/employee-erp)
cd employee-erp
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The application will be available at the local Vite development URL.

## 🎯 Project Objective

This project demonstrates practical full-stack development skills, including REST API development, authentication, authorization, database operations, frontend integration, error handling, and deployment.

---

**Developed as a Full Stack Development Project.**
