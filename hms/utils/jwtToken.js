// Function to generate JWT token, set it in a cookie, and send response
export const generateToken = (user, message, statusCode, res) => {

    // Generate JWT token using the method defined in User schema
    const token = user.generateJsonWebToken();

    // Decide cookie name based on user role (separates admin & patient authentication)
    const cookieName = user.role === "Admin" ? "adminToken" : "patientToken";

    console.log("✅ Token generated:", token);
    console.log("✅ Setting cookie for user:", user.email);


    // Send response with status code, set cookie, and return JSON
    res
        .status(statusCode)
        .cookie(cookieName, token, {
            // Cookie expiration (converted from days to milliseconds)
            expires: new Date(
                Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
            ),
            // Prevents client-side JavaScript from accessing the cookie (security measure)
            httpOnly: true,
            secure: false,
            sameSite: "lax", // allows cookie on same-origin navigations
            path: "/",
        })
        .json({
            success: true,   // Indicates operation success
            message,         // Custom message (e.g., "Login Successful")
            user,            // Send back user details
            token,           // Send back token (useful for mobile clients, Postman, etc.)
        });
};
