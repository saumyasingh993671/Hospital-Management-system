import { catchAsyncErrors } from "../Middlewares/catchAsyncErrors.js"
import ErrorHandler from "../Middlewares/ErrorMiddleware.js"
import { Appointment } from "../models/appointmentSchema.js"
import { User } from "../models/ClientUserSchema.js"

// ---------------------------
// Create a new appointment
// ---------------------------
export const postAppointment = catchAsyncErrors(async (req, res, next) => {

    // Check if request body is empty
    if (!req.body || Object.keys(req.body).length === 0) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    // Extract fields from request body
    const {
        firstName,
        lastName,
        email,
        phone,
        nic,
        dob,
        gender,
        appointment_date,
        department,
        doctor_firstName,
        doctor_lastName,
        hasVisited,
        address,
    } = req.body;

    // Validate if any required field is missing
    if (
        !firstName ||
        !lastName ||
        !email ||
        !phone ||
        !nic ||
        !dob ||
        !gender ||
        !appointment_date ||
        !department ||
        !doctor_firstName ||
        !doctor_lastName ||
        !address
    ) {
        return next(new ErrorHandler("Please Fill Full Form!", 400));
    }

    // Check if doctor exists in the system with given details
    const isConflict = await User.find({
        firstName: doctor_firstName,
        lastName: doctor_lastName,
        role: "Doctor",
        doctorDepartment: department
    });

    // If no doctor found
    if (isConflict.length === 0) {
        return next(new ErrorHandler("Doctor not Found!", 404));
    }

    // If multiple doctors found with same details (conflict case)
    if (isConflict.length > 1) {
        return next(
            new ErrorHandler("Doctors Conflict! Please Contact Through Email or Phone!", 404)
        );
    }

    // Get doctor ID and patient ID
    const doctorId = isConflict[0]._id;
    const patientId = req.user._id; // Patient is the logged-in user

    // Create a new appointment
    const appointment = await Appointment.create({
        firstName,
        lastName,
        email,
        phone,
        nic,
        dob,
        gender,
        appointment_date,
        department,
        doctor: {
            firstName: doctor_firstName,
            lastName: doctor_lastName
        },
        hasVisited,
        address,
        doctorId,
        patientId,
    });

    // Send success response
    res.status(200).json({
        success: true,
        message: "Appointment Sent Successfully!",
        appointment,
    });
});

// ---------------------------
// Get all appointments (for admin/doctor dashboard)
// ---------------------------
export const getAllAppointments = catchAsyncErrors(async (req, res, next) => {
    const appointments = await Appointment.find();
    res.status(200).json({
        success: true,
        appointments,
    });
});

// ---------------------------
// Update appointment status (like visited, cancelled, etc.)
// ---------------------------
export const updateAppointmentStatus = catchAsyncErrors(async (req, res, next) => {
    const { id } = req.params;

    // Check if appointment exists
    let appointment = await Appointment.findById(id);
    if (!appointment) {
        return next(new ErrorHandler("Appointment Not Found", 404));
    }

    // Update appointment with new data
    appointment = await Appointment.findByIdAndUpdate(id, req.body, {
        new: true,            // return updated document
        runValidators: true,  // validate fields
        useFindAndModify: false,
    });

    res.status(200).json({
        success: true,
        message: "Appointment Status Updated!",
        appointment,
    });
});

// ---------------------------
// Delete an appointment
// ---------------------------
export const deleteAppointment = catchAsyncErrors(async (req, res, next) => {
    const { id } = req.params;

    // Check if appointment exists
    let appointment = await Appointment.findById(id);
    if (!appointment) {
        return next(new ErrorHandler("Appointment Not Found", 404));
    }

    // Delete appointment
    await appointment.deleteOne();

    res.status(200).json({
        success: true,
        message: "Appointment Deleted!",
    });
});
