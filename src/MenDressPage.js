import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import p5 from "./p5.jpg";
import p6 from "./p6.png";
import p7 from "./p7.png";
import p8 from "./p8.png";

const menDresses = [
  { id: 5, name: "Royal Suit", image: p5, rent: 2200, buy: 2000 },
  { id: 6, name: "Casual Denim", image: p6, rent: 1400, buy: 1200 },
  { id: 7, name: "Ethnic Kurta", image: p7, rent: 1700, buy: 1500 },
  { id: 8, name: "Formal Grey Blazer", image: p8, rent: 2000, buy: 1800 },
];

function MenDressesPage() {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const [selectedMode, setSelectedMode] = useState({}); // { [id]: "rent" | "buy" }

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAdd = (dress) => {
    const mode = selectedMode[dress.id] || "rent";
    const price = mode === "buy" ? dress.buy : dress.rent;
    addToCart({ ...dress, price, mode, duration: 1 });
  };

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  const handleModeChange = (id, mode) => {
    setSelectedMode((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Men's Dresses</h2>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "30px" }}>
        {menDresses.map((dress) => (
          <div key={dress.id} style={{ width: "220px", border: "1px solid #ccc", borderRadius: "10px", padding: "15px" }}>
            <img
              src={dress.image}
              alt={dress.name}
              style={{ width: "100%", height: "280px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h3>{dress.name}</h3>
            <p>Rent: ₹{dress.rent}</p>
            <p>Buy: ₹{dress.buy}</p>

            <div style={{ marginBottom: "10px" }}>
              <label style={{ fontWeight: "bold" }}>Choose:</label>
              <select
                value={selectedMode[dress.id] || "rent"}
                onChange={(e) => handleModeChange(dress.id, e.target.value)}
                style={{
                  marginLeft: "10px",
                  padding: "6px",
                  borderRadius: "6px",
                  fontSize: "1rem",
                }}
              >
                <option value="rent">Rent</option>
                <option value="buy">Buy</option>
              </select>
              <p > ₹1200 will be refunded at the time of return of rent product</p>
            </div>

            {isInCart(dress.id) ? (
              <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <button
                  style={{ ...buttonStyle, backgroundColor: "#22c55e" }}
                  onClick={() => handleAdd(dress)}
                >
                  + Add One More
                </button>
                <button
                  style={{ ...buttonStyle, backgroundColor: "#ef4444" }}
                  onClick={() => handleRemove(dress.id)}
                >
                  ❌ Remove
                </button>
              </div>
            ) : (
              <button
                style={buttonStyle}
                onClick={() => handleAdd(dress)}
              >
                + Add to Cart
              </button>
            )}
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

export default MenDressesPage;