import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import EnquiryBanner from "./EnquiryBanner";
import { FaCalendarCheck, FaMoneyBillWave, FaVials, FaHospital } from "react-icons/fa";

// ✅ Export enquiryTypes for use in other files
export const enquiryTypes = [
    {
        title: "Appointment Query",
        description: "Ask about booking, rescheduling, or cancellation.",
        color: "#1f69b3ff",
        enquiryType: "appointment",
        icon: <FaCalendarCheck size={40} />,
        initialMessages: [
            { sender: "bot", text: "Hello! I can help you with appointment bookings. What do you need assistance with?" }
        ],
    },
    {
        title: "Billing & Payment Query",
        description: "Questions related to bills or payment issues.",
        color: "#57dbc7ff",
        enquiryType: "billing",
        icon: <FaMoneyBillWave size={40} />,
        initialMessages: [
            { sender: "bot", text: "Hi! I can assist you with billing and payment queries. How can I help?" }
        ],
    },
    {
        title: "Lab Result Query",
        description: "Check your lab test reports and updates.",
        color: "#0bb9f3ff",
        enquiryType: "lab",
        icon: <FaVials size={40} />,
        initialMessages: [
            { sender: "bot", text: "Hello! You can ask about your lab results here. Which report do you want to know about?" }
        ],
    },
    {
        title: "Hospital Services Query",
        description: "Inquire about services, timings, or facilities.",
        color: "#56cda3ff",
        enquiryType: "services",
        icon: <FaHospital size={40} />,
        initialMessages: [
            { sender: "bot", text: "Hi! I can answer questions about hospital services. What would you like to know?" }
        ],
    },
];

const EnquiryCardsArray = () => {
    const [activeEnquiry, setActiveEnquiry] = useState(null);

    return (
        <Container style={{ padding: "80px 20px" }}>
            <h2 className="text-center mb-4">Quick Enquiry</h2>
            <Row className="g-4">
                {enquiryTypes.map((enquiry, index) => (
                    <Col key={index} md={6} lg={3}>
                        <Card
                            className="text-center h-100 shadow-sm"
                            style={{ cursor: "pointer", backgroundColor: enquiry.color, color: "#fff" }}
                            onClick={() => setActiveEnquiry(index)}
                        >
                            <Card.Body>
                                <div style={{ fontSize: "40px", marginBottom: "10px" }}>
                                    {enquiry.icon}
                                </div>
                                <Card.Title>{enquiry.title}</Card.Title>
                                <Card.Text>{enquiry.description}</Card.Text>
                                <Button variant="light" onClick={() => setActiveEnquiry(index)}>
                                    Start Enquiry
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {activeEnquiry !== null && (
                <EnquiryBanner
                    enquiry={enquiryTypes[activeEnquiry]}
                    onClose={() => setActiveEnquiry(null)}
                />
            )}
        </Container>
    );
};

export default EnquiryCardsArray;
