import express from "express";

// Import all necessary controller functions
import {
    addNewAdmin,
    addNewDoctor,
    getAllDoctors,
    getUserDetails,
    login,
    logoutAdmin,
    logoutPatient,
    patientRegister
} from "../Controller/UserController.js";

// Import authentication middleware
import { isAdminAuthenticated, isPatientAuthenticated } from "../Middlewares/Auth.js";

// Create a new Express router instance
const router = express.Router();

/**
 * -----------------------------------------
 * Route: POST /patient/register
 * Description: Register a new patient in the system
 * Middleware: None (open for anyone to register)
 * Controller: patientRegister handles creating a new patient in DB
 */
router.post("/patient/register", patientRegister);

/**
 * -----------------------------------------
 * Route: POST /login
 * Description: User login for patients/admins/doctors
 * Middleware: None
 * Controller: login verifies credentials and returns JWT
 */
router.post("/login", login);

/**
 * -----------------------------------------
 * Route: POST /admin/addnew
 * Description: Add a new admin (accessible only by existing admin)
 * Middleware: isAdminAuthenticated ensures only admins can access
 * Controller: addNewAdmin handles creating a new admin in DB
 */
router.post("/admin/addnew", isAdminAuthenticated, addNewAdmin);

/**
 * -----------------------------------------
 * Route: GET /doctors
 * Description: Fetch a list of all doctors
 * Middleware: None (public)
 * Controller: getAllDoctors retrieves all users with role "Doctor"
 */
router.get("/doctors", getAllDoctors);

/**
 * -----------------------------------------
 * Route: GET /admin/me
 * Description: Get details of the logged-in admin
 * Middleware: isAdminAuthenticated
 * Controller: getUserDetails returns admin's info
 */
router.get("/admin/me", isAdminAuthenticated, getUserDetails);

/**
 * -----------------------------------------
 * Route: GET /patient/me
 * Description: Get details of the logged-in patient
 * Middleware: isPatientAuthenticated
 * Controller: getUserDetails returns patient's info
 */
router.get("/patient/me", isPatientAuthenticated, getUserDetails);

/**
 * -----------------------------------------
 * Route: GET /admin/logout
 * Description: Logout the admin (clears token cookie)
 * Middleware: isAdminAuthenticated
 * Controller: logoutAdmin handles logout
 */
router.get("/admin/logout", isAdminAuthenticated, logoutAdmin);

/**
 * -----------------------------------------
 * Route: GET /patient/logout
 * Description: Logout the patient (clears token cookie)
 * Middleware: isPatientAuthenticated
 * Controller: logoutPatient handles logout
 */
router.get("/patient/logout", isPatientAuthenticated, logoutPatient);

/**
 * -----------------------------------------
 * Route: POST /doctor/addnew
 * Description: Add a new doctor (only admin can add)
 * Middleware: isAdminAuthenticated
 * Controller: addNewDoctor handles doctor creation and uploads avatar
 */
router.post("/doctor/addnew", isAdminAuthenticated, addNewDoctor);

// Export the router so it can be used in the main server file
export default router;
