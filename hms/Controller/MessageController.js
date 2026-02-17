import { catchAsyncErrors } from '../Middlewares/catchAsyncErrors.js'
import { Message } from "../models/MessageSchema.js";
import ErrorHandler from '../Middlewares/ErrorMiddleware.js';


// ---------------------------
// Send a new message (Patient/Visitor contact form)
// ---------------------------
export const sendMessage = catchAsyncErrors(async (req, res, next) => {
    const { firstName, lastName, email, phone, message } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !message) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    // Create a new message document in the database
    await Message.create({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim()
    });

    // Send success response
    res.status(200).json({
        success: true,
        message: "Message sent successfully",
    });
});

// ---------------------------
// Get all messages (role-based access)
// ---------------------------
export const getAllMessages = catchAsyncErrors(async (req, res, next) => {
  let messages;

  // ✅ Admin can see ALL messages
  if (req.user.role === "Admin") {
    messages = await Message.find().sort({ createdAt: -1 }); // latest first

  // ✅ Patient can only see THEIR OWN messages
  } else if (req.user.role === "Patient") {
    messages = await Message.find({ email: req.user.email }).sort({ createdAt: -1 });

  // ❌ Other roles not allowed
  } else {
    return next(new ErrorHandler("Unauthorized role", 403));
  }

  // Send response with count and messages
  res.status(200).json({
    success: true,
    count: messages.length,
    messages,
  });
});

