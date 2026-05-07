# Explanation of Frontend and Backend Connection

This document explains exactly how the Frontend (React/Vite) and the Backend (Node.js/Express) communicate with each other in this MERN stack Job Portal project. It highlights the specific files where this connection is established and managed.

---

## 1. How the Connection Works (High-Level)

The application uses a **Client-Server Architecture** communicating over **HTTP REST APIs**:
1. The **Frontend** runs on a development server (typically `http://localhost:5173` or `5174`). It acts as the client.
2. The **Backend** runs on a separate development server (typically `http://localhost:5011`). It acts as the API server.
3. The Frontend uses a library called `axios` to send HTTP requests (GET, POST, PUT, DELETE) to the Backend.
4. The Backend receives these requests, interacts with the MongoDB database, and sends back a JSON response along with HTTP status codes.
5. For authentication, the Backend sends back a secure HTTP-Only cookie containing a JWT (JSON Web Token). The Frontend browser automatically stores this cookie and sends it back with future requests to prove the user is logged in.

---

## 2. Where the Connection Happens (File by File)

Here are the specific files where the connection is configured and executed.

### A. Frontend Files (Initiating the Request)

*   **`Frontend/src/utils/data.js`**
    *   **What it does:** This file stores the base URLs for the Backend APIs. It is the central dictionary telling the frontend *where* to send requests.
    *   **Code Example:** `export const USER_API_ENDPOINT = "http://localhost:5011/api/user";`

*   **Frontend Components (e.g., `Frontend/src/components/authentication/Login.jsx`, `Frontend/src/components/components_lite/Navbar.jsx`)**
    *   **What they do:** These React components contain the actual logic that triggers when a user clicks a button (like Login, Logout, or Apply). They use `axios` to make the network request.
    *   **Crucial Detail:** Notice that these requests almost always include `{ withCredentials: true }`. This tells the browser to send cookies (like the authentication token) along with the request.
    *   **Code Example (from Navbar Logout):** 
        ```javascript
        const res = await axios.post(`${USER_API_ENDPOINT}/logout`, {}, {
            withCredentials: true,
        });
        ```

*   **Frontend Custom Hooks (e.g., `Frontend/src/hooks/useGetAllAppliedJobs.jsx`)**
    *   **What they do:** Similar to components, custom hooks use `axios` to automatically fetch data (like the user's applied jobs) as soon as a component loads, storing the result in Redux state.

### B. Backend Files (Receiving the Request)

*   **`Backend/index.js`**
    *   **What it does:** This is the main entry point of the server. It handles **CORS (Cross-Origin Resource Sharing)**. Because the frontend and backend are on different ports, the browser considers them different websites. The CORS configuration here explicitly tells the browser "It is safe to allow the frontend to talk to this backend."
    *   **Crucial Detail:** `credentials: true` is required here so the backend accepts cookies from the frontend.
    *   **Code Example:**
        ```javascript
        const corsOptions = {
          origin: true, 
          credentials: true,
        };
        app.use(cors(corsOptions));
        
        // This maps the URL from data.js to the specific routes
        app.use("/api/user", userRoute); 
        ```

*   **Backend Routes (e.g., `Backend/routes/user.route.js`)**
    *   **What they do:** These files act like a traffic cop. When a request hits `/api/user/login`, the route file directs that traffic to the `login` function in the controller.

*   **Backend Controllers (e.g., `Backend/controllers/user.controller.js`)**
    *   **What they do:** This is where the actual work happens. For example, the `login` controller verifies the password and then establishes the connection by generating the JWT token and attaching it to the response as a cookie.
    *   **Crucial Detail:** This is where the `sameSite` policy is set, which dictates how browsers handle the cross-port cookies.
    *   **Code Example:**
        ```javascript
        return res.status(200).cookie("token", token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: "lax", // Allows the frontend to read/send the cookie
        }).json({ message: "Welcome back", user, success: true });
        ```

*   **Backend Middleware (e.g., `Backend/middleware/isAuthenticated.js`)**
    *   **What it does:** When the frontend tries to do something protected (like apply for a job), the request first goes through this middleware. It acts as a bouncer, checking if the frontend sent the `token` cookie.
    *   **Code Example:**
        ```javascript
        const token = req.cookies.token;
        if (!token) { return res.status(401).json({ message: "No token provided" }); }
        ```

---

## Summary of the Flow

1. User clicks "Login" in **`Login.jsx`**.
2. **`Login.jsx`** uses the URL from **`data.js`** to send an `axios.post` request to `http://localhost:5011/api/user/login`.
3. The request arrives at **`Backend/index.js`**, which allows it via the `cors` middleware.
4. It is routed by **`user.route.js`** to the `login` function in **`user.controller.js`**.
5. The backend verifies the user and sends back a response with a `token` cookie.
6. The frontend browser saves that cookie.
7. Next time the user clicks "Apply" in **`Description.jsx`**, `axios` sends the request *with* the cookie (`withCredentials: true`).
8. The backend intercepts it in **`isAuthenticated.js`**, verifies the cookie, and allows the application to proceed!
