
import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import p1 from "./p1.jpg";
import p2 from "./p2.jpg";
import p3 from "./p3.jpg";
import p4 from "./p4.jpg";

const dresses = [
  { id: 1, name: "Elegant Red", image: p1, rent: 1700, buy: 1500 },
  { id: 2, name: "Classic Blue", image: p2, rent: 1800, buy: 1600 },
  { id: 3, name: "Floral Pink", image: p3, rent: 1600, buy: 1400 },
  { id: 4, name: "Golden Glam", image: p4, rent: 1200, buy: 1800 },
];

function WomenDressesPage() {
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
    <div style={styles.container}>
      <h2 style={styles.heading}>Women's Wear</h2>
      <div style={styles.grid}>
        {dresses.map((dress) => (
          <div key={dress.id} style={styles.card}>
            <img src={dress.image} alt={dress.name} style={styles.image} />
            <p style={styles.name}>{dress.name}</p>
            <p style={styles.price}>Rent: ₹{dress.rent} | Buy: ₹{dress.buy}</p>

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
            </div>
<p style={styles.note}> ₹1000 will be refunded at the time of return of rent product</p>
            {isInCart(dress.id) ? (
              <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <button
                  style={{ ...styles.button, backgroundColor: "#22c55e" }}
                  onClick={() => handleAdd(dress)}
                >
                  + Add One More
                </button>
                <button
                  style={{ ...styles.button, backgroundColor: "#ef4444" }}
                  onClick={() => handleRemove(dress.id)}
                >
                  ❌ Remove
                </button>
              </div>
            ) : (
              <button style={styles.button} onClick={() => handleAdd(dress)}>
                + Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "50px",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "10px",
    color: "#1e3a8a",
  },
  note: {
    fontSize: "1.2rem",
    color: "#10b981",
    marginBottom: "30px",
    fontWeight: "500",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    padding: "20px",
    width: "250px",
    transition: "transform 0.3s ease",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "10px",
  },
  name: {
    fontSize: "1.2rem",
    marginTop: "10px",
    fontWeight: "bold",
    color: "#333",
  },
  price: {
    fontSize: "1rem",
    color: "#555",
  },
  button: {
    marginTop: "10px",
    padding: "8px 16px",
    fontSize: "1rem",
    borderRadius: "6px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default WomenDressesPage;
