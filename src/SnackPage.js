import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import image1 from "./image1.jpg";
import image2 from "./image2.jpg";
import image3 from "./image3.jpg";
import image4 from "./image4.jpg";
import image5 from "./image5.jpg";
import image6 from "./image6.jpg";
import image7 from "./image7.jpg";
import image8 from "./image8.jpg";
import image9 from "./image9.jpg";
import image10 from "./image10.jpg";
import image11 from "./image11.jpg";
import image12 from "./image12.jpg";

function SnackPage() {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);

  const snacksList = [
    { id: 1, name: "Cold Coffee", image: image2, price: 45 },
    { id: 2, name: "Muruku", image: image3, price: 40 },
    { id: 3, name: "Hide and Seek", image: image4, price: 30 },
    { id: 4, name: "Kurkure", image: image5, price: 20 },
    { id: 5, name: "Ferrero Rocher", image: image6, price: 400 },
    { id: 6, name: "Celebrations", image: image7, price: 350 },
    { id: 7, name: "Biscuits", image: image8, price: 40 },
    { id: 8, name: "Lays", image: image9, price: 70 },
    { id: 9, name: "Chikki", image: image10, price: 50 },
    { id: 10, name: "Dark Fantasy", image: image11, price: 60 },
    { id: 11, name: "Pringles", image: image12, price: 90 },
    { id: 12, name: "Milkshake", image: image1, price: 35 },
  ];

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAddSnack = (snack) => {
    addToCart({ ...snack, duration: 1 });
  };

  const handleRemoveSnack = (id) => {
    removeFromCart(id);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Pick Your Snacks</h2>
      <div style={styles.snackList}>
        {snacksList.map((snack) => (
          <div key={snack.id} style={styles.snackCard}>
            <img src={snack.image} alt={snack.name} style={styles.snackImage} />
            <div style={styles.snackInfo}>
              <div style={styles.snackText}>
                <h3 style={styles.snackName}>{snack.name}</h3>
                <p style={styles.snackPrice}>₹{snack.price}</p>
              </div>
              {isInCart(snack.id) ? (
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    style={{ ...styles.addButton, borderColor: "#22c55e", color: "#22c55e" }}
                    onClick={() => handleAddSnack(snack)}
                  >
                    + Add One More
                  </button>
                  <button
                    style={{ ...styles.addButton, borderColor: "#ef4444", color: "#ef4444" }}
                    onClick={() => handleRemoveSnack(snack.id)}
                  >
                    ❌ Remove
                  </button>
                </div>
              ) : (
                <button
                  style={styles.addButton}
                  onClick={() => handleAddSnack(snack)}
                >
                  + Add
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "80px",
    paddingBottom: "60px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  heading: {
    fontSize: "3.5rem",
    marginBottom: "40px",
    color: "#f75104",
    textTransform: "uppercase",
    letterSpacing: "2px",
    fontWeight: "700",
  },
 snackList: {
  display: "grid",
gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "24px",
  width: "90%",
  maxWidth: "1200px",
},

  snackCard: {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  backgroundColor: "#fdf5e6",
  color: "#1e293b",
  borderRadius: "16px",
  padding: "20px",
  boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
  textAlign: "center",
},

 snackImage: {
  width: "120px",
  height: "120px",
  borderRadius: "12px",
  objectFit: "contain",
  marginBottom: "12px",
},

  snackInfo: {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  alignItems: "center",
},

  snackText: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  snackName: {
    margin: 0,
    fontSize: "1.6rem",
    fontWeight: "600",
  },
  snackPrice: {
    margin: 0,
    fontSize: "1.3rem",
    color: "#444",
  },
  addButton: {
    padding: "8px 16px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "2px solid #ef4444",
    fontWeight: "600",
    cursor: "pointer",
    backgroundColor: "#fff",
    color: "#ef4444",
    whiteSpace: "nowrap",
  },
};

export default SnackPage;
