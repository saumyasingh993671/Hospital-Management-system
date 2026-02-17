import express from "express";

// Import controller functions to handle message operations
import { getAllMessages, sendMessage } from "../Controller/MessageController.js";

// Import authentication middleware
import { isAdminAuthenticated } from "../Middlewares/Auth.js";

// Create a new router instance
const router = express.Router();

/**
 * -----------------------------------------
 * Route: POST /
 * Description: Allows any user (patient or otherwise) to send a message
 * Middleware: None (open for all users)
 * Controller: sendMessage handles saving the message to the database
 */
router.post("/", sendMessage);

/**
 * -----------------------------------------
 * Route: GET /getall
 * Description: Allows an admin to view all messages sent by users
 * Middleware: isAdminAuthenticated ensures that only authenticated admins can access this route
 * Controller: getAllMessages fetches and returns all message records
 */
router.get("/getall", isAdminAuthenticated, getAllMessages);

// Export the router so it can be used in the main server file
export default router;
