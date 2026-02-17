// HospitalMap.js
import React from "react";
import { Card, Button } from "antd";


/**
 * HospitalMap Component
 * Displays a map showing the selected hospital's location on OpenStreetMap.
 * Props:
 * - hospital: Object containing hospital details and coordinates
 * - onClose: Function to close the map modal
 */
const HospitalMap = ({ hospital, onClose }) => {
  // If no hospital data is provided, return nothing
  if (!hospital) return null;

  // Extract latitude and longitude (handles both direct and nested values)
  const lat = hospital.lat || hospital.center?.lat;
  const lon = hospital.lon || hospital.center?.lon;

  return (
    // Overlay background for modal effect
    <div className="map-overlay">
      {/* Ant Design Card displaying hospital name and embedded map */}
      <Card
        title={hospital.tags?.name || "Unnamed Hospital"}
        className="map-card"
        extra={
          <Button type="primary" onClick={onClose}>
            Close
          </Button>
        }
      >
        {lat && lon ? (
          // Embedded OpenStreetMap iframe showing hospital location
          <iframe
            title="Hospital Location"
            width="100%"
            height="400px"
            className="map-frame"
            loading="lazy"
            allowFullScreen
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.01}%2C${lat - 0.01}%2C${lon + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lon}`}
          />
        ) : (
          <p>Coordinates not available</p>
        )}
      </Card>
    </div>
  );
};

export default HospitalMap;
