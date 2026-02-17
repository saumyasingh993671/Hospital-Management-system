import mongoose from "mongoose";
import validator from "validator";

/**
 * -----------------------------------------
 * Message Schema
 * -----------------------------------------
 * Defines the structure of the "Message" collection in MongoDB.
 * Stores messages sent by Patients or other users.
 */
const MessageSchema = new mongoose.Schema({
    // Sender's first name
    firstName: {
        type: String,
        required: true, // Mandatory field
        minLength: [3, "First Name must contain at least 3 characters!"], // Minimum length validation
    },

    // Sender's last name
    lastName: {
        type: String,
        required: true,
        minLength: [3, "Last Name must contain at least 3 characters!"], // Minimum length validation
    },

    // Sender's email address
    email: {
        type: String,
        required: true,
        trim: true, // Removes extra spaces before and after
        validate: [validator.isEmail, "Please provide a valid email!"], // Validates proper email format
    },

    // Sender's phone number
    phone: {
        type: String,
        required: true,
        validate: {
            validator: (v) => /^\d{10,11}$/.test(v), // Must be 10-11 digits
            message: "Phone number must contain 10 to 11 digits!",
        },
    },

    // Message content
    message: {
        type: String,
        required: true, // Cannot be empty
        minLength: [10, "Message must contain at least 10 characters!"], // Minimum message length
        maxLength: [500, "Message cannot exceed 500 characters!"], // Maximum message length for reasonable storage
    }
}, {
    timestamps: true // Automatically adds `createdAt` and `updatedAt` fields
});

/**
 * Export the Message model based on the schema
 * This model will interact with the "messages" collection in MongoDB
 */
export const Message = mongoose.model("Message", MessageSchema);
