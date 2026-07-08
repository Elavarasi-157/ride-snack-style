import React from "react";
import { Link } from "react-router-dom";

function DressGallery({ dresses }) {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Men's Dresses</h2>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "30px" }}>
        {dresses.map((dress) => (
          <div key={dress.id} style={{ width: "220px", border: "1px solid #ccc", borderRadius: "10px", padding: "15px" }}>
            <img
              src={dress.image}
              alt={dress.name}
              style={{ width: "100%", height: "280px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h3 style={{ margin: "10px 0" }}>{dress.name}</h3>
            <p>Rent: ₹{dress.rent}</p>
            <p>Buy: ₹{dress.buy}</p>
            <Link to={`/dress/${dress.id}`}>
              <button style={buttonStyle}>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "8px 16px",
  fontSize: "1rem",
  borderRadius: "6px",
  backgroundColor: "#10b981",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginTop: "10px",
};

export default DressGallery;
