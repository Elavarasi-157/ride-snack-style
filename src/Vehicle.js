import React, { useState, useContext } from "react";
import { CartContext } from "./CartContext";
import selfdrive from "./selfdrive.jpg";
import driver from "./driver.jpg";
import veh1 from "./veh1.jpg";
import veh2 from "./veh2.jpg";
import veh3 from "./veh3.jpg";
import veh4 from "./veh4.jpg";
import veh5 from "./veh5.jpg";


function VehiclePage() {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [needDriver, setNeedDriver] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const { addToCart } = useContext(CartContext);

  const indianCities = [
    "Delhi", "Mumbai", "Chennai", "Kolkata", "Bengaluru", "Hyderabad", "Ahmedabad",
    "Pune", "Jaipur", "Visakhapatnam", "Lucknow", "Indore", "Bhopal", "Coimbatore",
    "Nagpur", "Thiruvananthapuram", "Patna", "Vadodara", "Ludhiana", "Madurai",
    "Kovilpatti", "Perembalur", "Virudhunagar"
  ];

  const vehiclesList = [
    { id: 1, name: "CAR", image: veh1, basePrice: 3000 },
    { id: 2, name: "BIKE", image: veh2, basePrice: 1000 },
    { id: 3, name: "AC BUS", image: veh3, basePrice: 6000 },
    { id: 4, name: "VAN", image: veh4, basePrice: 5000 },
    { id: 5, name: "ELECTRIC CAR", image: veh5, basePrice: 2000 },
  ];

  const handleLocationChange = (e) => {
    const input = e.target.value;
    setLocation(input);
    const filtered = indianCities.filter(city =>
      city.toLowerCase().startsWith(input.toLowerCase())
    );
    setSuggestions(filtered);
  };

  const getNumberOfDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const toggleBooking = (vehicleId) => {
    const vehicle = vehiclesList.find((v) => v.id === vehicleId);
    const days = getNumberOfDays();
    const finalPrice = (vehicle.basePrice * days) + (needDriver ? 2000 * days : 0);

    const cartItem = {
      id: vehicle.id,
      name: vehicle.name,
      image: vehicle.image,
      price: finalPrice,
      duration: days,
      driver: needDriver,
      location,
      startDate,
      endDate,
    };

    const alreadySelected = selectedVehicles.includes(vehicleId);
    setSelectedVehicles((prev) =>
      alreadySelected ? prev.filter((id) => id !== vehicleId) : [...prev, vehicleId]
    );

    if (!alreadySelected) {
      addToCart(cartItem);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Book Your Ride</h2>
      <form style={styles.form}>
        <div style={{ position: "relative", width: "100%" }}>
          <label style={styles.label}>
            Location:
            <input
              type="text"
              value={location}
              onChange={handleLocationChange}
              style={styles.input}
              required
              autoComplete="off"
            />
          </label>
          {suggestions.length > 0 && (
            <ul style={styles.suggestionList}>
              {suggestions.map((city, index) => (
                <li
                  key={index}
                  style={styles.suggestionItem}
                  onClick={() => {
                    setLocation(city);
                    setSuggestions([]);
                  }}
                >
                  {city}
                </li>
              ))}
            </ul>
          )}
        </div>

        <label style={styles.label}>
          Start Date:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={styles.input}
            required
          />
        </label>

        <label style={styles.label}>
          End Date:
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={styles.input}
            required
          />
        </label>

        <label style={styles.label}>Click if you want driver:</label>
        <div style={styles.avatarToggle}>
          <img
            src={needDriver ? driver : selfdrive}
            alt="Driver choice"
            style={styles.avatar}
            onClick={() => setNeedDriver(!needDriver)}
          />
          <p style={styles.toggleText}>
            {needDriver ? "With Driver" : "Self Drive"}
          </p>
        </div>

        {startDate && endDate && (
          <p style={{ marginTop: "20px", fontSize: "1.2rem" }}>
            Duration: {getNumberOfDays() + 1} day(s)
          </p>
        )}

        <div style={styles.vehicleList}>
          {vehiclesList.map((vehicle) => {
            const isSelected = selectedVehicles.includes(vehicle.id);
            const days = getNumberOfDays();
            const finalPrice = (vehicle.basePrice * days) + (needDriver ? 2000 * days : 0);

            return (
              <div key={vehicle.id} style={styles.vehicleCard}>
                <img src={vehicle.image} alt={vehicle.name} style={styles.vehicleImage} />
                <div style={styles.vehicleInfo}>
                  <h3>{vehicle.name}</h3>
                  <p>Price: ₹{finalPrice}</p>
                  <button
                    style={{
                      ...styles.bookButton,
                      backgroundColor: isSelected ? "#10b981" : "white",
                      color: isSelected ? "white" : "#1e3a8a",
                    }}
                    onClick={() => toggleBooking(vehicle.id)}
                    type="button"
                  >
                    {isSelected ? "Selected" : "Book"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "white",
     color: "black",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "10px",
  },
  heading: {
    fontSize: "5rem",
    marginBottom: "30px",
     color: "#f75104",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    width: "300px",
    position: "relative",
  },
  label: {
    fontSize: "1.2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
     border: "2px solid black",
    marginTop: "5px",
    width: "100%",
  },
  suggestionList: {
    listStyle: "none",
    padding: "0",
    margin: "5px 0 0 0",
    backgroundColor: "white",
    color: "#1e3a8a",
    borderRadius: "5px",
    boxShadow: "0 2px 6px rgba(242, 242, 242, 0.2)",
    maxHeight: "150px",
    overflowY: "auto",
    width: "100%",
    position: "absolute",
    zIndex: 10,
  },
  suggestionItem: {
    padding: "10px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },
  avatarToggle: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
    marginTop: "10px",
  },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    transition: "transform 0.3s ease",
    animation: "floatAvatar 2s infinite ease-in-out",
  },

  toggleText: {
    marginTop: "10px",
    fontSize: "1.2rem",
    fontWeight: "bold",
  },
  vehicleList: {
  marginTop: "40px",
  display: "flex",
  flexDirection: "column",
  gap: "30px",
  width: "80%",
},
vehicleCard: {
  display: "flex",
  alignItems: "center",
    backgroundColor: "rgb(0, 0, 0)" , // ✅ was white
  color: "black",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  justifyContent: "space-between",
},
vehicleImage: {
  width: "180px",
  height: "120px",
  borderRadius: "8px",
  objectFit: "cover",
},
vehicleInfo: {
  flex: 1,
  marginLeft: "120px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  fontSize: "1.5rem",
},
bookButton: {
  padding: "7px 15px",
  fontSize: "1.2rem",
  borderRadius: "8px",
  border: "2px solid #1e3a8a",
  fontWeight: "bold",
  cursor: "pointer",
  alignSelf: "flex-start",
},

};

export default VehiclePage;
