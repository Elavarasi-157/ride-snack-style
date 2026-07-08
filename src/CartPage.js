import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";

function CartPage() {
  const { cartItems, removeFromCart, decreaseQuantity } = useContext(CartContext);
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) =>
      sum + ((item.price || 0) * (item.quantity || 1)),
    0
  );

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 10);
  const formattedDate = deliveryDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      alert("Please enter your delivery address.");
      return;
    }

    // Compute delivery date in DD-MM-YYYY for the backend
    const dd = deliveryDate.toLocaleDateString("en-IN", {
      day: "2-digit", month: "2-digit", year: "numeric"
    }).split("/").join("-"); // e.g. 13-06-2026

    try {
      const res = await fetch("http://localhost:5000/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1,           // Replace with real userId from login context
          total_amount: totalPrice,
          payment_mode: paymentMode,
          delivery_address: address,
          delivery_date: dd,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrderPlaced(true);
      } else {
        alert("Order failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      console.error("API error:", err);
      alert("Could not reach backend. Check that the server is running on port 5000.");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p style={styles.subtext}>Your cart is empty.</p>
      ) : (
        <>
          <div style={styles.cartList}>
            {cartItems.map((item) => (
              <div key={item.id} style={styles.cartCard}>
                <img src={item.image} alt={item.name} style={styles.image} />
                <div style={styles.info}>
                  <h3>{item.name}</h3>
                  <p>
                    Unit Price: ₹{item.price ? item.price.toLocaleString("en-IN") : "N/A"}
                  </p>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    Subtotal: ₹{item.price && item.quantity
                      ? (item.price * item.quantity).toLocaleString("en-IN")
                      : "N/A"}
                  </p>
                  {item.driver !== undefined && (
                    <p>{item.driver ? "With Driver" : "Self Drive"}</p>
                  )}
                  <p>{item.duration} day(s)</p>
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      style={{ ...styles.removeButton, backgroundColor: "#f59e0b" }}
                    >
                      ➖ Reduce
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={styles.removeButton}
                    >
                      ❌ Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.summary}>
            <h2>Total: ₹{totalPrice.toLocaleString("en-IN")}</h2>
            <p>Estimated Delivery Date: {formattedDate}</p>

            <label style={styles.label}>Delivery Address:</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={styles.textarea}
              placeholder="Enter your full address"
            />

            <label style={styles.label}>Payment Mode:</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              style={styles.select}
            >
              <option value="UPI">UPI</option>
              <option value="Card">Credit/Debit Card</option>
              <option value="COD">Cash on Delivery</option>
            </select>

            <button onClick={handlePlaceOrder} style={styles.orderButton}>
              Place Order
            </button>

            {orderPlaced && (
              <p style={styles.success}>✅ Order booked successfully!</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#4B0082",
    color: "white",
    padding: "60px 20px",
    fontFamily: "'Segoe UI', sans-serif",
    textAlign: "center",
  },
  heading: {
    fontSize: "4rem",
    marginBottom: "30px",
  },
  subtext: {
    fontSize: "1.5rem",
  },
  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    alignItems: "center",
  },
  cartCard: {
    display: "flex",
    backgroundColor: "white",
    color: "#1e293b",
    borderRadius: "12px",
    padding: "20px",
    width: "80%",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    justifyContent: "space-between",
  },
  image: {
    width: "120px",
    height: "80px",
    borderRadius: "8px",
    objectFit: "cover",
  },
  info: {
    flex: 1,
    marginLeft: "20px",
    textAlign: "left",
  },
  removeButton: {
    padding: "8px 16px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "white",
    cursor: "pointer",
  },
  summary: {
    marginTop: "40px",
    backgroundColor: "#ffffffff",
    color: "#1e293b",
    padding: "30px",
    borderRadius: "12px",
    width: "80%",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    textAlign: "left",
  },
  label: {
    fontWeight: "bold",
    fontSize: "1.2rem",
    marginTop: "20px",
    display: "block",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginTop: "10px",
  },
  select: {
    width: "100%",
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginTop: "10px",
  },
  orderButton: {
    marginTop: "30px",
    padding: "15px 25px",
    fontSize: "1.2rem",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  success: {
    marginTop: "20px",
    fontSize: "1.3rem",
    color: "#22c55e",
    fontWeight: "bold",
  },
};

export default CartPage;
