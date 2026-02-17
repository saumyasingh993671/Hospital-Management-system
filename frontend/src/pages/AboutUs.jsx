import React from "react";
import Hero from "../components/Hero";
import Biography from "../components/Biography";

const AboutUs = () => {
  return (
    <>
      <Hero className="nearest-hero" title={<>
      <span className="red-text">Know About LifeLine HealthCare</span> | Trusted, Smart, and Efficient Hospital Management System
    </>} imageUrl={"/about.png"}/>
      <Biography imageUrl={"/whoweare.png"}/>
    </>
  )
}

export default AboutUs