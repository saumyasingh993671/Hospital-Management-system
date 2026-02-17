// ChatLauncher.js
import React, { useState } from "react";
import { FaComments } from "react-icons/fa";
import EnquiryBanner from "./EnquiryBanner";
import { enquiryTypes } from "./EnquiryCardsArray"; // import enquiryTypes array

const ChatLauncher = () => {
  const [open, setOpen] = useState(false); // whether the chat panel is open
  const [selectedEnquiry, setSelectedEnquiry] = useState(null); // which enquiry type selected

  return (
    <>
      {/* Floating chat icon */}
      {!open && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            backgroundColor: "#007bff",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 9999,
            boxShadow: "0px 2px 10px rgba(0,0,0,0.3)",
          }}
          onClick={() => setOpen(true)}
        >
          <FaComments size={30} />
        </div>
      )}

      {/* Chat Panel */}
      {open && !selectedEnquiry && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            right: 0,
            width: "350px",
            maxHeight: "80vh",
            backgroundColor: "#fff",
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
            boxShadow: "-2px -2px 15px rgba(0,0,0,0.3)",
            zIndex: 9999,
            padding: "20px",
            overflowY: "auto",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
            <h5>Start a Chat</h5>
            <button
              style={{ background: "transparent", border: "none", fontSize: "18px", cursor: "pointer" }}
              onClick={() => setOpen(false)}
            >
              ✖
            </button>
          </div>

          <p>Please select your enquiry type:</p>
          {enquiryTypes.map((enquiry, i) => (
            <button
              key={i}
              style={{
                width: "100%",
                padding: "10px",
                margin: "5px 0",
                backgroundColor: enquiry.color,
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => setSelectedEnquiry(enquiry)}
            >
              {enquiry.title}
            </button>
          ))}
        </div>
      )}

      {/* Chatbot for selected enquiry */}
      {selectedEnquiry && (
        <EnquiryBanner
          enquiry={selectedEnquiry}
          onClose={() => {
            setSelectedEnquiry(null);
            setOpen(false);
          }}
        />
      )}
    </>
  );
};

export default ChatLauncher;
