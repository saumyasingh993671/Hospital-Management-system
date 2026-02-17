import express from "express";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import { DbConnection } from "./database/DbConnection.js";
import MessageRouter from "./router/MessageRouter.js";
import { ErrorMiddleware } from "./Middlewares/ErrorMiddleware.js";
import UserRouter from "./router/UserRouter.js";
import appointmentRouter from "./router/appointmentRouter.js";

// Create Express app
const App = express();

// Load environment variables from config.env
config({ path: "./config/config.env" });

// Enable CORS (Cross-Origin Resource Sharing) for frontend and dashboard
App.use(cors({
    origin: [process.env.FRONTEND_URL, process.env.DASHBOARD_URL], // Allowed domains
    methods: ["GET", "POST", "PUT", "DELETE"], // Allowed HTTP methods
    credentials: true, // Allow cookies to be sent
}));

// Middleware to parse cookies from requests
App.use(cookieParser());

// Middleware to parse incoming JSON requests
App.use(express.json());

// Middleware to parse URL-encoded data (from forms)
App.use(express.urlencoded({ extended: true }));

// Middleware to handle file uploads
App.use(fileUpload({
    useTempFiles: true, // Use temporary files instead of memory
    tempFileDir: "/temp/", // Temp folder for uploaded files
}));

// Route middlewares for different modules
App.use("/api/v1/message", MessageRouter); // Routes for sending and getting messages
App.use("/api/v1/user", UserRouter); // Routes for user authentication, registration, and management
App.use("/api/v1/appointment", appointmentRouter); // Routes for appointment management

// Connect to MongoDB database
DbConnection();

// Handle invalid routes (404)
App.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

// Global error handling middleware (must be at the end)
App.use(ErrorMiddleware);

export default App;
