import mongoose from "mongoose";
import validator from "validator";

/**
 * -----------------------------------------
 * Appointment Schema
 * -----------------------------------------
 * Defines the structure of the "Appointment" collection in MongoDB.
 * Includes patient details, doctor details, appointment info, and status.
 */
const appointmentschema = new mongoose.Schema({
  // Patient's first name
  firstName: {
    type: String,
    required: true, // Field is mandatory
    minLength: [3, "First Name must contain at least 3 characters!"], // Minimum length validation
  },

  // Patient's last name
  lastName: {
    type: String,
    required: true,
    minLength: [3, "Last Name must contain at least 3 characters!"],
  },

  // Patient's email
  email: {
    type: String,
    required: true,
    trim: true, // Removes extra spaces at the start/end
    validate: [validator.isEmail, "Please provide a valid email!"], // Validates proper email format
  },

  // Patient's phone number
  phone: {
    type: String,
    required: true,
    validate: {
      validator: (v) => /^\d{10,11}$/.test(v), // Must be 10-11 digits
      message: "Phone number must contain 10 to 11 digits!",
    },
  },

  // Patient's NIC (National Identity Card) number
  nic: {
    type: String,
    required: true,
    validate: {
      validator: (v) => /^\d{13}$/.test(v), // Must be exactly 13 digits
      message: "NIC must contain exactly 13 digits!",
    },
  },

  // Patient's date of birth
  dob: {
    type: Date,
    required: [true, "DOB is required"], // Custom error message
  },

  // Patient's gender
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"], // Accepts only these values
  },

  // Date of appointment
  appointment_date: {
    type: String,
    required: true,
  },

  // Department for the appointment (e.g., Radiology, Cardiology)
  department: {
    type: String,
    required: true,
  },

  // Doctor details (embedded object)
  doctor: {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    }
  },

  // Flag to check if patient has visited the doctor
  hasVisited: {
    type: Boolean,
    default: false, // Default is false
  },

  // MongoDB ObjectId referencing the doctor
  doctorId: {
    type: mongoose.Schema.ObjectId,
    required: true,
  },

  // MongoDB ObjectId referencing the patient
  patientId: {
    type: mongoose.Schema.ObjectId,
    required: true,
  },

  // Patient's address
  address: {
    type: String,
    required: true,
  },

  // Status of the appointment
  status: {
    type: String,
    enum: ["Pending", "Accepted", "Rejected"], // Only these three values are allowed
    default: "Pending", // Default status
  },
});

/**
 * Export the Appointment model based on the schema.
 * This model will interact with the "appointments" collection in MongoDB.
 */
export const Appointment = mongoose.model("Appointment", appointmentschema);
