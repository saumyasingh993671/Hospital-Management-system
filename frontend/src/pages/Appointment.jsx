import React from "react";
import Hero from "../components/Hero";
import AppointmentForm from "../components/AppointmentForm";

const Appointment = () => {
  return (
    <>
    <Hero className="nearest-hero"
        title={<>
      <span className="green-text">Schedule Your Appointment</span><span className="titlespan"> | Trusted, Smart, and Efficient Hospital Management System</span>
    </>}
        imageUrl={"/signin.png"}
      />
      <AppointmentForm/>
    </>
  )
}

export default Appointment