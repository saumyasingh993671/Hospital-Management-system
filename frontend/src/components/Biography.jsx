import React from 'react'

const Biography = ({ imageUrl }) => {
    return (
        <div className='container biography'>
            <div className='banner'>
                <img src={imageUrl} alt="about img" />
            </div>
            <div className="banner">
                <p>Biography</p>
                <h3>Who We Are</h3>
                <p>LifeLine HealthCare is a trusted and efficient Hospital Management System that aims to streamline hospital operations and improve patient care through smart digital solutions.</p>
                <p>Our system helps hospitals manage patient records, appointments, billing, and staff workflows in a seamless and organized way.</p>
                <p>By integrating advanced technology with healthcare management, LifeLine HealthCare ensures accuracy, reduces errors, and enhances the overall patient experience.</p>
                <p>LifeLine HealthCare also provides detailed analytics and reporting tools to help administrators make informed decisions quickly and effectively.</p>
                <p>With a user-friendly interface and secure data handling, our system empowers hospitals to focus more on patient care while automating routine administrative tasks.</p>
                <p>Trusted. Smart. Efficient.</p>
            </div>
        </div>
    )
}

export default Biography