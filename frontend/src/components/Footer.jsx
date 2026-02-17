import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLocationArrow,
  FaPhone,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { ChevronDown, ChevronUp } from "lucide-react";

const Footer = () => {
  const [showHours, setShowHours] = useState(false);

  const toggleHours = () => setShowHours(!showHours);

  const hours = [
    { id: 1, day: "Monday", time: "9:00 AM - 11:00 PM" },
    { id: 2, day: "Tuesday", time: "12:00 PM - 12:00 AM" },
    { id: 3, day: "Wednesday", time: "10:00 AM - 10:00 PM" },
    { id: 4, day: "Thursday", time: "9:00 AM - 9:00 PM" },
    { id: 5, day: "Friday", time: "3:00 PM - 9:00 PM" },
    { id: 6, day: "Saturday", time: "9:00 AM - 3:00 PM" },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo & About */}
        <div className="footer-section logo-section">
          <img src="/logo.png" alt="LifeLine Logo" className="footer-logo" />
          <p>
            LifeLine HealthCare — your trusted and efficient hospital management
            system offering smart healthcare services for everyone.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/appointment">Appointment</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        {/* Working Hours */}
        <div className="footer-section">
          <h4 className="collapsible" onClick={toggleHours}>
            Working Hours
            <span className="arrow-icon">
              {showHours ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          </h4>

          {showHours && (
            <ul className="hours-list">
              {hours.map((day) => (
                <li key={day.id}>
                  <span className="day">{day.day}</span>
                  <span className="time">{day.time}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Contact Us */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <FaPhone className="icon" />
            <span>+91 999-999-9999</span>
          </div>
          <div className="contact-item">
            <MdEmail className="icon" />
            <span>lifecare@gmail.com</span>
          </div>
          <div className="contact-item">
            <FaLocationArrow className="icon" />
            <span>Noida, India</span>
          </div>
          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <hr />
      <p className="footer-bottom">
        © {new Date().getFullYear()} LifeLine HealthCare. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
