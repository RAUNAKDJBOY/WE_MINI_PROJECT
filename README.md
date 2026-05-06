# Job Portal Application

Welcome to the Job Portal project! This is a comprehensive job board platform built using the MERN stack (MongoDB, Express, React, Node.js). It allows job seekers to find and apply for jobs and employers to post and manage job listings.

## 🚀 Tech Stack

This project is built using modern web development technologies to ensure performance, scalability, and an excellent user experience.

- **Frontend:** React (with Vite), Tailwind CSS, Redux Toolkit, Framer Motion, Radix UI
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT), BcryptJS, Cloudinary, Multer
- **Database:** MongoDB, Mongoose
- **Tooling:** ESLint, Prettier, Nodemon

---

## 💻 Frontend

The frontend is a Single Page Application (SPA) built to be fast, responsive, and visually appealing.

**Key Technologies & Libraries:**
- **React 18 & Vite:** For blazing-fast development and optimized production builds.
- **Tailwind CSS & Radix UI:** For highly customizable, accessible, and responsive styling.
- **Redux Toolkit & Redux Persist:** For robust global state management (handling user sessions, job data, etc.) and persisting state across reloads.
- **React Router DOM:** For seamless client-side routing.
- **Framer Motion:** To provide smooth and dynamic UI animations.
- **Axios:** For making asynchronous HTTP requests to the backend.

---

## ⚙️ Backend

The backend is a RESTful API built with Node.js and Express. It handles business logic, authentication, file uploads, and database interactions.

**Key Technologies & Features:**
- **Node.js & Express.js:** Provides a fast, non-blocking runtime and lightweight routing framework.
- **Authentication:** Uses `jsonwebtoken` (JWT) for secure authentication. Tokens are securely stored in HTTP-only cookies. Passwords are hashed using `bcryptjs`.
- **File Management:** Uses `multer` for handling multipart/form-data (like resumes and profile pictures) and `cloudinary` along with `datauri` for cloud-based media storage.
- **Security & Middleware:** Implements `cors` to manage cross-origin resource sharing and `cookie-parser` for handling cookie-based sessions.

---

## 🗄️ Database

The application uses a NoSQL database approach to handle dynamic data schemas efficiently.

- **MongoDB:** A NoSQL document database used to store users, companies, jobs, and applications.
- **Mongoose:** An elegant MongoDB object modeling tool for Node.js. It provides a straight-forward, schema-based solution to model application data, complete with built-in type casting, validation, and query building.

---

## 🔗 Frontend and Backend Connection

The frontend and backend communicate securely over HTTP via a REST API architecture. 

**Connection Details:**
1. **API Requests:** The React frontend uses **Axios** to send HTTP requests (GET, POST, PUT, DELETE) to the backend API endpoints (e.g., `/api/user`, `/api/job`).
2. **CORS Configuration:** The backend uses the `cors` middleware configured with `credentials: true` to securely accept requests from the frontend origin, ensuring that cookies (containing JWTs) are successfully transmitted across domains.
3. **Authentication Flow:** 
   - When a user logs in, the backend validates credentials and generates a JWT.
   - The backend attaches this JWT to an HTTP-only cookie in the response.
   - For subsequent authenticated requests, the browser automatically includes this cookie. The backend `cookie-parser` reads it, and an authentication middleware verifies the JWT before granting access to protected routes.
4. **Data Exchange:** The frontend sends data in JSON format or `FormData` (for files), and the backend processes it, interacting with MongoDB, and responds with JSON data.

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js installed on your local machine
- A MongoDB cluster or local MongoDB instance
- Cloudinary credentials for image uploads

### 1. Clone the repository
```bash
git clone <repository-url>
```

### 2. Backend Setup
```bash
cd Backend
npm install
```
- Create a `.env` file in the `Backend` directory and add your environment variables (e.g., `PORT`, `MONGO_URI`, `SECRET_KEY`, Cloudinary keys).
- Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd Frontend
npm install
```
- Start the frontend server:
```bash
npm run dev
```

Once both servers are running, open your browser and navigate to the frontend URL (typically `http://localhost:5173/`).
