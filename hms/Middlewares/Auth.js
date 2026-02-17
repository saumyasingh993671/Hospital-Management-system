import { User } from "../models/ClientUserSchema.js"; // Import the User model to access user data from DB
import { catchAsyncErrors } from "./catchAsyncErrors.js"; // Middleware to handle async errors without try-catch
import ErrorHandler from "./ErrorMiddleware.js"; // Custom error handler class
import jwt from "jsonwebtoken"; // Library to verify and decode JWT tokens

/**
 * -----------------------------------------
 * Middleware: isAdminAuthenticated
 * -----------------------------------------
 * This middleware checks if the request comes from an authenticated Admin.
 * Steps:
 * 1. Get the adminToken from cookies.
 * 2. If token does not exist, throw an authentication error.
 * 3. Verify the token using JWT_SECRET_KEY.
 * 4. Fetch the user from the database using the decoded id.
 * 5. Check if the user's role is 'Admin'. If not, throw a 403 error.
 * 6. If all checks pass, allow the request to continue (next()).
 */
export const isAdminAuthenticated = catchAsyncErrors(async(req, res, next) => {
    const token = req.cookies.adminToken; // Get token from cookies

    if(!token){
        return next(new ErrorHandler("Admin Not Authenticated!", 400)); // Throw error if no token
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY); // Decode and verify token
    req.user = await User.findById(decoded.id); // Get user from DB

    if(req.user.role !== "Admin"){ // Check if user role is Admin
        return next(
            new ErrorHandler(
                `${req.user.role} not authorized for this resources!`, 403
            )
        );
    }

    next(); // If everything is fine, continue to the next middleware/controller
});

/**
 * -----------------------------------------
 * Middleware: isPatientAuthenticated
 * -----------------------------------------
 * This middleware checks if the request comes from an authenticated Patient.
 * Steps:
 * 1. Get the patientToken from cookies.
 * 2. If token does not exist, throw an authentication error.
 * 3. Verify the token using JWT_SECRET_KEY.
 * 4. Fetch the user from the database using the decoded id.
 * 5. Check if the user's role is 'Patient'. If not, throw a 403 error.
 * 6. If all checks pass, allow the request to continue (next()).
 */
export const isPatientAuthenticated = catchAsyncErrors(async(req, res, next) => {
    const token = req.cookies.patientToken; // Get token from cookies

    if(!token){
        return next(new ErrorHandler("Patient Not Authenticated!", 400)); // Throw error if no token
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY); // Decode and verify token
    req.user = await User.findById(decoded.id); // Get user from DB

    if(req.user.role !== "Patient"){ // Check if user role is Patient
        return next(
            new ErrorHandler(
                `${req.user.role} not authorized for this resources!`, 403
            )
        );
    }

    next(); // If everything is fine, continue to the next middleware/controller
});
