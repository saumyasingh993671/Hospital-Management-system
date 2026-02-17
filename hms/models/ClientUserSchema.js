import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/**
 * -----------------------------------------
 * User Schema
 * -----------------------------------------
 * Defines the structure of the "User" collection in MongoDB.
 * Includes Admin, Patient, and Doctor roles with relevant details.
 */
const Userschema = new mongoose.Schema({
  // User's first name
  firstName: {
    type: String,
    required: true, // Mandatory field
    minLength: [3, "First Name must contain at least 3 characters!"], // Minimum length validation
  },

  // User's last name
  lastName: {
    type: String,
    required: true,
    minLength: [3, "Last Name must contain at least 3 characters!"],
  },

  // User's email
  email: {
    type: String,
    required: true,
    trim: true, // Removes extra spaces
    validate: [validator.isEmail, "Please provide a valid email!"], // Validate proper email format
  },

  // User's phone number
  phone: {
    type: String,
    required: true,
    validate: {
      validator: (v) => /^\d{10,11}$/.test(v), // Must be 10-11 digits
      message: "Phone number must contain 10 to 11 digits!",
    },
  },

  // User's NIC (National Identity Card) number
  nic: {
    type: String,
    required: true,
    validate: {
      validator: (v) => /^\d{13}$/.test(v), // Must be exactly 13 digits
      message: "NIC must contain exactly 13 digits!",
    },
  },

  // User's date of birth
  dob: {
    type: Date,
    required: [true, "DOB is required"], // Custom error message
  },

  // User's gender
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"], // Accepts only these values
  },

  // User's password
  password: {
    type: String,
    minLength: [8, "Password must contain at least 8 characters!"], // Minimum password length
    required: true,
    select: false, // Do not return password by default in queries
  },

  // Role of the user: Admin, Patient, or Doctor
  role: {
    type: String,
    required: true,
    enum: ["Admin", "Patient", "Doctor"], // Only these values allowed
  },

  // Department of the doctor (if role is Doctor)
  doctorDepartment: {
    type: String,
  },

  // Avatar of the doctor (Cloudinary image)
  docAvatar: {
    public_id: String, // Cloudinary public ID
    url: String,       // Cloudinary URL
  },
});

/**
 * Pre-save hook to hash password before saving to database
 * Only hashes if password is modified or new
 */
Userschema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10); // Hash password with salt rounds = 10
  next();
});

/**
 * Method to compare entered password with hashed password
 * Returns true if matched, false otherwise
 */
Userschema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Method to generate JWT token for authentication
 * Includes user ID and expires according to environment variable
 */
Userschema.methods.generateJsonWebToken = function () {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRES }
  );
};

/**
 * Export the User model based on the schema
 * This model will interact with the "users" collection in MongoDB
 */
export const User = mongoose.model("User", Userschema);
