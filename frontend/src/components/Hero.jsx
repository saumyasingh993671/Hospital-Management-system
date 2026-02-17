import React from 'react'

const Hero = ({ title, imageUrl, className }) => {
  return (
    <div className={`hero container ${className ? className : ""}`}>
      <div className='banner'>
        <h1>{title}</h1>
        <p>
          LifeLine HealthCare is a smart and reliable Hospital Management System that
          streamlines operations, improves patient care, and ensures efficient healthcare services.
        </p>
      </div>
      <div className='banner'>
        <img src={imageUrl} alt="hero" className='animated-image'/>
        <span>
          <img src="/Vector.png" alt="vector" />
        </span>
      </div>
    </div>
  )
}

export default Hero
