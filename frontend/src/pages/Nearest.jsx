import React from "react";
import Hero from "../components/Hero";
import Nearestlocation from "../components/Nearestlocation";

const Nearest = () => {
  return (
    <>
    <Hero className="nearest-hero"
        title={<>
      <span className="red-text">See the Nearest Hospital Near your Location</span> | Trusted, Smart, and Efficient Hospital Management System
    </>}
        imageUrl={"/signin.png"}
      />
      <Nearestlocation/>
    </>
  )
}

export default Nearest