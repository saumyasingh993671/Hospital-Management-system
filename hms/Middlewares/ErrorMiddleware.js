/**
 * -----------------------------------------
 * ErrorHandler Class
 * -----------------------------------------
 * Custom Error class extending JavaScript's built-in Error class.
 * Allows setting both an error message and HTTP status code.
 */
class ErrorHandler extends Error {
    /**
     * @param {string} message - Error message to display
     * @param {number} statusCode - HTTP status code (e.g., 400, 404, 500)
     */
    constructor(message, statusCode) {
        super(message); // Call parent Error constructor with message
        this.statusCode = statusCode; // Assign HTTP status code
    }
}

/**
 * -----------------------------------------
 * ErrorMiddleware
 * -----------------------------------------
 * Express error-handling middleware that standardizes error responses.
 * Handles common Mongoose, JWT, and general errors.
 *
 * @param {Error} err - The error object
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {Function} next - Express next middleware function
 */
export const ErrorMiddleware = (err, req, res, next) => {
    // Set default error message and status code if not already set
    err.message = err.message || "Internal Server Error";
    err.statusCode = err.statusCode || 500;

    // Handle MongoDB duplicate key error (e.g., unique email already exists)
    if (err.code === 11000) {
        const message = `Duplicate ${Object.keys(err.keyValue)} Entered`;
        err = new ErrorHandler(message, 400);
    }

    // Handle invalid JWT errors
    if (err.name === "JsonWebTokenError") {
        const message = "JSON Web Token is invalid, Try Again!";
        err = new ErrorHandler(message, 400);
    }

    // Handle expired JWT errors
    if (err.name === "TokenExpiredError") {
        const message = "JSON Web Token is Expired, Try Again!";
        err = new ErrorHandler(message, 400);
    }

    // Handle Mongoose CastError (invalid ObjectId)
    if (err.name === "CastError") {
        const message = `Invalid ${err.path}!`;
        err = new ErrorHandler(message, 400);
    }

    // If Mongoose validation errors exist, join all messages into a single string
    const errorMessage = err.errors
        ? Object.values(err.errors)
            .map((error) => error.message)
            .join(" ")
        : err.message;

    // Send the standardized JSON response
    return res.status(err.statusCode).json({
        success: false,
        message: errorMessage,
    });
};

export default ErrorHandler;
