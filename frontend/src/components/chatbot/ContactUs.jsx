// Contact.js
import React from "react";
import EnquiryCardsArray from "./EnquiryCardsArray"; // ✅ Enquiry cards
import ChatLauncher from "./ChatLauncher"; // ✅ Floating chat button

const ContactUs = ({ collapsed }) => {
  return (
    <div
      style={{
        padding: "70px",
        transition: "margin-left 0.3s ease",
        marginLeft: collapsed ? "80px" : "220px",
      }}
    >
      {/* Enquiry Cards at the top */}
      <EnquiryCardsArray />

      {/* Floating Chat Widget */}
      <ChatLauncher />
    </div>
  );
};

export default ContactUs;
