import React from "react";
import Chatbot from "./Chatbot";

const EnquiryBanner = ({ enquiry, onClose }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.8)",
        zIndex: 9999,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "8px",
          padding: "30px",
          maxWidth: "800px",
          width: "100%",
          position: "relative",
        }}
      >
        <button
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            background: "#f44336",
            color: "#fff",
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={onClose}
        >
          Close
        </button>

        {/* Enquiry Title */}
        <h2 style={{ marginBottom: "10px" }}>{enquiry.title}</h2>

        {/* Enquiry Description */}
        <p style={{ color: "#555", fontSize: "0.9rem", marginBottom: "20px" }}>
          {enquiry.description}
        </p>

        {/* Chatbot */}
        <Chatbot
          enquiryType={enquiry.enquiryType}
          initialMessages={enquiry.initialMessages}
        />
      </div>
    </div>
  );
};

export default EnquiryBanner;
