import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./style.png"; // Your background image
function DressSearchPage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.toLowerCase().includes("women")) {
      navigate("/women-dresses");
    } else if (query.toLowerCase().includes("men")) {
      navigate("/men-dresses");
    }
  };

  return (
    <div style={{
      backgroundImage: `url(${style})`,
      backgroundSize: "cover",
      height: "85vh",
      padding: "50px",
      color: "white",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
        “Style is a way to say who you are without having to speak.”
      </h1>
      <input
        type="text"
        placeholder="Search for Women or Men wear"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "15px",
          fontSize: "1.5rem",
          borderRadius: "8px",
          width: "400px",
          marginBottom: "30px"
        }}
      />
      <br />
      <button onClick={handleSearch} style={{
        padding: "15px 30px",
        fontSize: "1.5rem",
        borderRadius: "8px",
        backgroundColor: "#10b981",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
      }}>
        Search
      </button>
    </div>
  );
}

export default DressSearchPage;
