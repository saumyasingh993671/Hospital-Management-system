// 📄 NearestLocation.js
import React, { useState } from "react";
import { Select, Card, Row, Col, Typography, Spin, message,Button } from "antd";
import HospitalMap from "./HospitalMap"; // Modal component to display map location
import GradientBackground from "./GradientBackground"; // Animated gradient wrapper


// Ant Design components
const { Title, Paragraph } = Typography;
const { Option } = Select;

// ----------------------------
// State–City Mapping (Dropdown)
// ----------------------------
const stateCityData = {
  UttarPradesh: ["Lucknow", "Kanpur", "Prayagraj", "Varanasi"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  Delhi: ["New Delhi"],
  Karnataka: ["Bengaluru", "Mysuru"],
  TamilNadu: ["Chennai", "Coimbatore"],
};

// ----------------------------
// City Coordinates (for API queries)
// ----------------------------
const cityCoordinates = {
  Lucknow: { lat: 26.8467, lon: 80.9462 },
  Kanpur: { lat: 26.4499, lon: 80.3319 },
  Prayagraj: { lat: 25.4358, lon: 81.8463 },
  Varanasi: { lat: 25.3176, lon: 82.9739 },
  Mumbai: { lat: 19.076, lon: 72.8777 },
  Pune: { lat: 18.5204, lon: 73.8567 },
  Nagpur: { lat: 21.1458, lon: 79.0882 },
  "New Delhi": { lat: 28.6139, lon: 77.209 },
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
  Mysuru: { lat: 12.2958, lon: 76.6394 },
  Chennai: { lat: 13.0827, lon: 80.2707 },
  Coimbatore: { lat: 11.0168, lon: 76.9558 },
};

// ----------------------------
// Unsplash API for hospital images
// ----------------------------
const UNSPLASH_ACCESS_KEY = "q7vmkYHJV61zpjM13gaG23pUgo3bvN1B06oDLey2vys";

// Function to fetch hospital-related images dynamically from Unsplash
const fetchHospitalImage = async (hospitalName, city) => {
  try {
    const query = `${hospitalName} hospital ${city}`;
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query
      )}&client_id=${UNSPLASH_ACCESS_KEY}&per_page=1`
    );
    const data = await response.json();

    // If image found, return it; else fallback
    if (data.results && data.results.length > 0) {
      return data.results[0].urls.small;
    }
  } catch (error) {
    console.error("Unsplash fetch error:", error);
  }
  // Default fallback image if API fails
  return "https://cdn-icons-png.flaticon.com/512/2966/2966485.png";
};

// ----------------------------
// Main Component
// ----------------------------
const Nearestlocation = () => {
  // React State Hooks
  const [state, setState] = useState(null);
  const [city, setCity] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [limit, setLimit] = useState(10); // Number of hospitals to display

  // ----------------------------
  // Fetch hospitals based on city
  // ----------------------------
  const fetchHospitals = async (cityName, radius = 10000) => {
    if (!cityCoordinates[cityName]) {
      message.error("Coordinates for this city not found.");
      return;
    }

    const { lat, lon } = cityCoordinates[cityName];
    setLoading(true);

    try {
      // Overpass API Query (OpenStreetMap)
      const query = `
        [out:json][timeout:25];
        (
          node["amenity"="hospital"](around:${radius},${lat},${lon});
          way["amenity"="hospital"](around:${radius},${lat},${lon});
          relation["amenity"="hospital"](around:${radius},${lat},${lon});
        );
        out center;
      `;

      // Fetch data from Overpass API
      const response = await fetch(
        `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      if (!data.elements || data.elements.length === 0) {
        message.warning("No hospitals found in this city.");
        setHospitals([]);
      } else {
        // Remove duplicate hospitals using Map()
        const uniqueHospitals = Array.from(
          new Map(data.elements.map((h) => [h.id, h])).values()
        );

        // Attach images (from Unsplash if not already available)
        const hospitalsWithImages = await Promise.all(
          uniqueHospitals.map(async (h) => {
            if (!h.tags?.image) {
              h.unsplashImage = await fetchHospitalImage(
                h.tags?.name || "hospital",
                cityName
              );
            }
            return h;
          })
        );

        setHospitals(hospitalsWithImages);
      }
    } catch (error) {
      console.error("Error fetching hospitals:", error);
      message.error("Failed to fetch hospitals.");
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------
  // Fetch hospitals using user's current GPS location
  // ----------------------------
  const fetchNearbyHospitals = async (lat, lon, radius = 5000) => {
    setLoading(true);
    try {
      const query = `
        [out:json][timeout:25];
        (
          node["amenity"="hospital"](around:${radius},${lat},${lon});
          way["amenity"="hospital"](around:${radius},${lat},${lon});
          relation["amenity"="hospital"](around:${radius},${lat},${lon});
        );
        out center;
      `;

      const response = await fetch(
        `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      if (!data.elements || data.elements.length === 0) {
        message.warning("No hospitals found near your location.");
        setHospitals([]);
      } else {
        const uniqueHospitals = Array.from(
          new Map(data.elements.map((h) => [h.id, h])).values()
        );

        const hospitalsWithImages = await Promise.all(
          uniqueHospitals.map(async (h) => {
            if (!h.tags?.image) {
              h.unsplashImage = await fetchHospitalImage(
                h.tags?.name || "hospital",
                "nearby"
              );
            }
            return h;
          })
        );

        setHospitals(hospitalsWithImages);
      }
    } catch (error) {
      console.error("Error fetching nearby hospitals:", error);
      message.error("Failed to fetch nearby hospitals.");
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------
  // Use device GPS to find nearby hospitals
  // ----------------------------
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      message.error("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchNearbyHospitals(latitude, longitude);
      },
      (err) => {
        console.error("Geolocation error:", err);
        message.error("Failed to get your location.");
      }
    );
  };

  // ----------------------------
  // JSX Render Section
  // ----------------------------
  return (
    <div className="nearest-container .nearest-location-container">
      {/* Title Section */}
      <Title level={2} className="nearest-title">
        🏥 Hospitals Location
      </Title>

      <Paragraph className="nearest-description">
        Please select your <strong>State</strong> and <strong>City</strong> to see
        hospitals, or click <strong>📍 Use My Location</strong> to find nearby hospitals.
      </Paragraph>

      {/* Filters Section */}
      <Row gutter={16} justify="center" className="filter-row">
        {/* State Dropdown */}
        <Col>
          <Select
            placeholder="Select State"
            style={{ width: 200 }}
            onChange={(value) => {
              setState(value);
              setCity(null);
              setHospitals([]);
            }}
          >
            {Object.keys(stateCityData).map((st) => (
              <Option key={st} value={st}>
                {st}
              </Option>
            ))}
          </Select>
        </Col>

        {/* City Dropdown */}
        <Col>
          <Select
            placeholder="Select City"
            style={{ width: 200 }}
            value={city}
            onChange={(value) => {
              setCity(value);
              fetchHospitals(value);
            }}
            disabled={!state}
          >
            {state &&
              stateCityData[state].map((ct) => (
                <Option key={ct} value={ct}>
                  {ct}
                </Option>
              ))}
          </Select>
        </Col>

        {/* Limit Dropdown */}
        <Col>
          <Select
            placeholder="Number of Hospitals"
            style={{ width: 180 }}
            value={limit}
            onChange={(value) => setLimit(value)}
          >
            {[5, 10, 15, 20].map((num) => (
              <Option key={num} value={num}>
                {num}
              </Option>
            ))}
          </Select>
        </Col>
      </Row>

      {/* Nearest Hospital Button Section */}
      <Row justify="center" className="nearest-button-row">
        <Col xs={24} sm={18} md={12} lg={8}>
          <GradientBackground
            gradients={[
              "linear-gradient(135deg, #6ca0dc, #70d6d3)",  // soft blue → light aqua
              "linear-gradient(135deg, #7a9cc6, #9b8ecf)",  // soft blue → gentle purple
              "linear-gradient(135deg, #5aa8a7, #7dbfc1)",  // calm aqua → teal
              "linear-gradient(135deg, #8c7db2, #7ca1c8)",  // light purple → muted blue
            ]}

            interval={5000}
            className="gradient-card"
          >
            <Title level={5} className="gradient-title">
              📍 Find Nearest Hospital
            </Title>
            <Paragraph className="gradient-text">
              Click below to locate hospitals near your current location.
            </Paragraph>
            <Button
              size="large"
              className="nearest-hospital-btn"
              onClick={handleUseMyLocation}
            >
              📍 Nearest Hospital Location
            </Button>
          </GradientBackground>
        </Col>
      </Row>

      {/* Hospital Cards Section */}
      {loading ? (
        <Spin size="large" className="loading-spinner" />
      ) : hospitals.length > 0 ? (
        <GradientBackground className="hospital-section">
          <Row gutter={[16, 16]}>
            {hospitals.slice(0, limit).map((hosp, index) => {
              const lat = hosp.lat || hosp.center?.lat;
              const lon = hosp.lon || hosp.center?.lon;
              const hospitalName = hosp.tags?.name || "Unnamed Hospital";

              return (
                <Col xs={24} sm={12} md={8} lg={6} key={index}>
                  <Card
                    title={hospitalName}
                    bordered
                    hoverable
                    className="hospital-card"
                    actions={[
                      <Button
                        className="view-map-btn"
                        onClick={() => setSelectedHospital(hosp)}
                      >
                        📍 View on Map
                      </Button>
                      ,
                    ]}
                  >
                    {/* Display Hospital Image */}
                    <img
                      src={
                        hosp.tags?.image ||
                        hosp.unsplashImage ||
                        "https://cdn-icons-png.flaticon.com/512/2966/2966485.png"
                      }
                      alt={hospitalName}
                      className="hospital-image"
                    />

                    {/* Hospital Info */}
                    <div>
                      <p>
                        <strong>Type:</strong> {hosp.tags?.amenity || "Hospital"}
                      </p>
                      {city && (
                        <p>
                          <strong>City:</strong> {city}
                        </p>
                      )}
                      {lat && lon && (
                        <p>
                          <strong>Lat:</strong> {lat.toFixed(3)},{" "}
                          <strong>Lon:</strong> {lon.toFixed(3)}
                        </p>
                      )}
                      {hosp.tags?.opening_hours && (
                        <p>
                          <strong>Opening Hours:</strong> {hosp.tags.opening_hours}
                        </p>
                      )}
                    </div>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </GradientBackground>
      ) : null}

      {/* Map Modal */}
      {selectedHospital && (
        <HospitalMap
          hospital={selectedHospital}
          onClose={() => setSelectedHospital(null)}
        />
      )}

    </div>
  );
};

export default Nearestlocation;
