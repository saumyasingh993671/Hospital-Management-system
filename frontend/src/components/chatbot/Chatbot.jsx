import React, { useState, useRef, useEffect } from "react";
import { Button, Form } from "react-bootstrap";

const Chatbot = ({ initialMessages = [], enquiryType }) => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getBotResponse = (msg) => {
    msg = msg.toLowerCase().trim();

    // ✅ Greetings and thank you
    const greetings = ["hi", "hello", "hey"];
    const thanks = ["thank you", "thanks", "thx","thank u","thankyou","thanx","ok thanks","ok thank you"];
    const ok = ["ok","okay","sure"]

    if (greetings.includes(msg)) return "Hello! How can I help you today?";
    if (thanks.includes(msg)) return "You're welcome! 😊";
    if (ok.includes(msg)) {
      return "Great. Is there anything else I can help you?";
    }

    // if user says yes
    if (msg.toLowerCase().includes("yes") || msg.toLowerCase().includes("yeah") || msg.toLowerCase().includes("yep")) {
      return "Sure! Please tell me what you need help with.";
    }

    // if user says no
    if (msg.toLowerCase().includes("no") || msg.toLowerCase().includes("nope")) {
      return "Alright! Have a great day 😊";
    }

    // Existing enquiry-based responses
    switch (enquiryType) {
      case "appointment":
        if (msg.includes("book")) return "You can book an appointment via our portal or call our reception.";
        if (msg.includes("reschedule")) return "To reschedule, please provide your appointment ID.";
        return "I can help with booking, rescheduling, or cancellation of appointments.";

      case "billing":
        if (msg.includes("invoice")) return "You can view or download your invoice from the billing section.";
        if (msg.includes("payment")) return "Payments can be made online via credit/debit card or UPI.";
        return "I can assist with billing and payment issues.";

      case "lab":
        if (msg.includes("report")) return "Your lab report is available in the 'My Reports' section of the portal.";
        if (msg.includes("test")) return "You can schedule lab tests online or visit our lab.";
        return "I can provide updates on your lab tests and reports.";

      case "services":
        if (msg.includes("timing")) return "Hospital timings are 8 AM to 8 PM daily.";
        if (msg.includes("facility")) return "We have OPD, IPD, emergency, lab, and pharmacy facilities.";
        return "I can answer questions about hospital services, timings, or facilities.";

      default:
        return "How can I assist you today?";
    }
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMessage = { sender: "user", text: input.trim() };
    const botMessage = { sender: "bot", text: getBotResponse(input) };
    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: "400px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        overflow: "hidden",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      {/* Chat messages */}
      <div
        style={{
          padding: "15px",
          overflowY: "auto",
          maxHeight: "400px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: "20px",
                maxWidth: "80%",
                background: msg.sender === "user" ? "#007bff" : "#e0e0e0",
                color: msg.sender === "user" ? "#fff" : "#333",
                wordBreak: "break-word",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input and Send button */}
      <div
        style={{
          padding: "10px",
          borderTop: "1px solid #ddd",
          display: "flex",
          gap: "10px",
          backgroundColor: "#fff",
        }}
      >
        <Form.Control
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={{ borderRadius: "20px", padding: "8px 15px" }}
        />
        <Button
          variant="primary"
          onClick={sendMessage}
          style={{ borderRadius: "20px", padding: "8px 20px" }}
        >
          Send
        </Button>
      </div>
    </div>
  );
};

export default Chatbot;
