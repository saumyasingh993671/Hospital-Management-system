import express from "express";

// Import controller functions to handle appointment operations
import { postAppointment, getAllAppointments, updateAppointmentStatus, deleteAppointment } from "../Controller/appointmentController.js";

// Import authentication middlewares
import { isAdminAuthenticated, isPatientAuthenticated } from "../Middlewares/Auth.js";

// Create a new router instance
const router = express.Router();

/**
 * -----------------------------------------
 * Route: POST /post
 * Description: Allows a patient to create a new appointment
 * Middleware: isPatientAuthenticated ensures that only authenticated patients can access
 * Controller: postAppointment handles creating and saving the appointment
 */
router.post("/post", isPatientAuthenticated, postAppointment);

/**
 * -----------------------------------------
 * Route: GET /getall
 * Description: Allows an admin to view all appointments
 * Middleware: isAdminAuthenticated ensures that only authenticated admins can access
 * Controller: getAllAppointments fetches and returns all appointment records
 */
router.get("/getall", isAdminAuthenticated, getAllAppointments);

/**
 * -----------------------------------------
 * Route: PUT /update/:id
 * Description: Allows an admin to update the status or details of a specific appointment by its ID
 * Middleware: isAdminAuthenticated ensures that only authenticated admins can update appointments
 * Controller: updateAppointmentStatus updates appointment status or details
 */
router.put("/update/:id", isAdminAuthenticated, updateAppointmentStatus);

/**
 * -----------------------------------------
 * Route: DELETE /delete/:id
 * Description: Allows an admin to delete a specific appointment by its ID
 * Middleware: isAdminAuthenticated ensures that only authenticated admins can delete appointments
 * Controller: deleteAppointment handles the deletion of the appointment
 */
router.delete("/delete/:id", isAdminAuthenticated, deleteAppointment);

// Export the router so it can be used in the main server file
export default router;
