import { catchAsyncErrors } from "../Middlewares/catchAsyncErrors.js";
import ErrorHandler from "../Middlewares/ErrorMiddleware.js";
import { User } from "../models/ClientUserSchema.js";
import { generateToken } from "../utils/jwtToken.js";
import cloudinary from "cloudinary";

/**
 * -------------------------------
 * Register a new Patient
 * -------------------------------
 */
export const patientRegister = catchAsyncErrors(async (req, res, next) => {
    // Ensure request body is not empty
    if (!req.body || Object.keys(req.body).length === 0) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    const { firstName, lastName, email, phone, password, gender, dob, nic, role } = req.body;

    // Validate all required fields
    if (!firstName || !lastName || !email || !phone || !password || !gender || !dob || !nic || !role) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
        return next(new ErrorHandler("User already Registered!", 400));
    }

    // Create new user
    user = await User.create({ firstName, lastName, email, phone, password, gender, dob, nic, role });

    // Generate JWT token and send response
    generateToken(user, "User Registered!", 201, res);
});

/**
 * -------------------------------
 * Login (for Admin/Patient/Doctor)
 * -------------------------------
 */
export const login = catchAsyncErrors(async (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return next(new ErrorHandler("Please Provide all Details!", 400));
    }

    const { email, password, ConfirmPassword, role } = req.body;

    // Check all details provided
    if (!email || !password || !ConfirmPassword || !role) {
        return next(new ErrorHandler("Please Provide all details!", 400));
    }

    // Passwords must match
    if (password !== ConfirmPassword) {
        return next(new ErrorHandler("Password and Confirm Password do not match!", 400));
    }

    // Check if user exists
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
        return next(new ErrorHandler("Invalid Email or Password!", 400));
    }

    // Verify password
    const isPasswordMatched = await user.comparePassword(password);
    if (!isPasswordMatched) {
        return next(new ErrorHandler("Invalid Password!", 400));
    }

    // Verify role
    if (role !== user.role) {
        return next(new ErrorHandler("User with this Role is not Found!", 400));
    }

    // Generate JWT token
    generateToken(user, "User Login Successfully!", 200, res);
});

/**
 * -------------------------------
 * Register a new Admin
 * -------------------------------
 */
export const addNewAdmin = catchAsyncErrors(async (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    const { firstName, lastName, email, phone, password, gender, dob, nic } = req.body;

    // Validate all fields
    if (!firstName || !lastName || !email || !phone || !password || !gender || !dob || !nic) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    // Check if already registered
    const isRegistered = await User.findOne({ email });
    if (isRegistered) {
        return next(new ErrorHandler(`${isRegistered.role} with this Email already exist!`));
    }

    // Create Admin
    const admin = await User.create({ firstName, lastName, email, phone, password, gender, dob, nic, role: "Admin" });

    res.status(201).json({
        success: true,
        message: "New Admin Registered!",
    });
});

/**
 * -------------------------------
 * Get all Doctors
 * -------------------------------
 */
export const getAllDoctors = catchAsyncErrors(async (req, res, next) => {
    const doctors = await User.find({ role: "Doctor" });
    res.status(200).json({
        success: true,
        doctors
    });
});

/**
 * -------------------------------
 * Get current User details
 * -------------------------------
 */
export const getUserDetails = catchAsyncErrors(async (req, res, next) => {
    const user = req.user; // user comes from auth middleware
    res.status(200).json({
        success: true,
        user,
    });
});

/**
 * -------------------------------
 * Logout Admin
 * -------------------------------
 */
export const logoutAdmin = catchAsyncErrors(async (req, res, next) => {
    res.status(200)
        .cookie("adminToken", "", { httpOnly: true, expires: new Date(Date.now()) })
        .json({
            success: true,
            message: "Admin Log Out Successfully!"
        });
});

/**
 * -------------------------------
 * Logout Patient
 * -------------------------------
 */
export const logoutPatient = catchAsyncErrors(async (req, res, next) => {
    res.status(200)
        .cookie("patientToken", "", { httpOnly: true, expires: new Date(Date.now()) })
        .json({
            success: true,
            message: "Patient Log Out Successfully!"
        });
});

/**
 * -------------------------------
 * Register a new Doctor with Avatar (Cloudinary)
 * -------------------------------
 */
export const addNewDoctor = catchAsyncErrors(async (req, res, next) => {
    // Ensure avatar is uploaded
    if (!req.files || Object.keys(req.files).length === 0) {
        return next(new ErrorHandler("Doctor Avatar Required!", 400));
    }

    const { docAvatar } = req.files;
    const allowedFormats = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

    // Validate avatar format
    if (!allowedFormats.includes(docAvatar.mimetype)) {
        return next(new ErrorHandler("File Format Not Supported!", 400));
    }

    const { firstName, lastName, email, phone, password, gender, dob, nic, doctorDepartment } = req.body;

    // Check required fields
    if (!firstName || !lastName || !email || !phone || !password || !gender || !dob || !nic || !doctorDepartment) {
        return next(new ErrorHandler("Please Provide Full details!", 400));
    }

    // Check if doctor already exists
    const isRegistered = await User.findOne({ email });
    if (isRegistered) {
        return next(new ErrorHandler(`${isRegistered.role} already registered with this Email!`, 400));
    }

    // Upload avatar to Cloudinary
    const cloudinaryResponse = await cloudinary.uploader.upload(docAvatar.tempFilePath);
    if (!cloudinaryResponse || cloudinaryResponse.error) {
        console.log("Cloudinary Error:", cloudinaryResponse.error || "Unknown Cloudinary Error");
    }

    // Create doctor
    const doctor = await User.create({
        firstName,
        lastName,
        email,
        phone,
        password,
        gender,
        dob,
        nic,
        doctorDepartment,
        role: "Doctor",
        docAvatar: {
            public_id: cloudinaryResponse.public_id,
            url: cloudinaryResponse.secure_url,
        },
    });

    res.status(200).json({
        success: true,
        message: "New Doctor Registered!",
        doctor
    });
});
