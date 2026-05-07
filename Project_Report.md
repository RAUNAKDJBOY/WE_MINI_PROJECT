# Mini Project Report: MERN Stack Job Portal

## 1. Introduction
The NH-44 Job Portal is a comprehensive, modern web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It serves as a centralized platform designed to bridge the gap between job seekers (students), recruiters, and HR professionals. By leveraging modern web engineering practices, the portal provides a seamless, responsive, and secure experience for all user roles.

## 2. Objectives
*   **Unified Platform:** To create a single ecosystem where candidates can apply for jobs and recruiters can seamlessly post jobs and manage applications.
*   **Role-Based Access Control:** To provide distinct dashboards and functionalities for Students, Recruiters, and HR personnel.
*   **Efficient State Management:** To ensure smooth user experiences with fast, client-side routing and persistent global state.
*   **Secure Authentication:** To implement secure, cookie-based JWT authentication ensuring data privacy and secure session management.

## 3. System Design

### 3.1. Front-End (Client Side)
The client-side is a Single Page Application (SPA) designed for speed and aesthetics.
*   **Framework & Build Tool:** React.js powered by Vite for rapid development and optimized builds.
*   **Styling & UI:** Tailwind CSS combined with Radix UI components ensures a highly responsive and accessible user interface. Framer Motion is utilized for dynamic page transitions.
*   **State Management:** Redux Toolkit handles global state (like user sessions and job lists), with Redux Persist ensuring state remains intact across browser reloads.
*   **Routing:** React Router DOM manages client-side navigation without page refreshes.

### 3.2. Back-End (Server Side)
The server-side acts as a robust RESTful API handling all business logic and security.
*   **Environment:** Node.js with the Express.js framework.
*   **Authentication:** JSON Web Tokens (JWT) are generated upon login and securely stored in HTTP-only cookies, verified by custom middleware for protected routes.
*   **File Management:** Multer and Cloudinary are integrated to handle multipart form data, allowing users to upload resumes and profile pictures seamlessly.
*   **Security:** CORS is configured to allow secure cross-origin requests from the frontend, while bcryptjs is used for password hashing.

### 3.3. Database
A NoSQL approach is used to handle flexible and scalable data models.
*   **Database:** MongoDB cluster (or local instance).
*   **ODM:** Mongoose is used to define strict schemas for `Users`, `Companies`, `Jobs`, `Applications`, and `Announcements`, providing data validation and relationship mapping.

## 4. MERN Implementation
The system fully integrates the four technologies of the MERN stack. The React **Frontend** uses `axios` to make asynchronous HTTP requests to the Express **Backend**. The Backend processes these requests, executing CRUD (Create, Read, Update, Delete) operations against the MongoDB **Database** using Mongoose. The results are then serialized into JSON and sent back to the Frontend, which dynamically updates the Redux store and re-renders the UI without requiring a page reload.

## 5. Features of the System
*   **Multi-Role Authentication:** Secure login and registration tailored for Students, Recruiters, and HR.
*   **Student Dashboard:** Browse jobs, filter by criteria (location, salary, role), view detailed job descriptions, and one-click apply. Track applied jobs within the profile section.
*   **Recruiter Dashboard:** Register new companies, post new job openings, and view a list of applicants for specific jobs with the ability to update applicant status (e.g., Accepted, Rejected).
*   **HR Dashboard:** Advanced administrative features including employee statistics, onboarding management, mental health reports, and posting company-wide announcements.
*   **Profile Management:** Users can update their personal information, bio, skills, and upload resumes.

## 6. Conclusion
The MERN Stack Job Portal successfully demonstrates the practical application of modern web engineering technologies. By separating the frontend presentation layer from the backend API, the system achieves high scalability and maintainability. The project fulfills its objective of providing a robust, user-friendly, and secure platform that efficiently streamlines the recruitment and human resources management lifecycle.
