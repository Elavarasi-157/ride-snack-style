import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FrontPage from "./FrontPage";
import VehiclePage from "./Vehicle";
import SnackPage from "./SnackPage";
import CartPage from "./CartPage";
import DressSearchPage from "./DressSearchPage";
import WomenDressesPage from "./WomenDressesPage";
import MenDressesPage from "./MenDressPage";
import DressDetailsPage from "./DressDetailsPage";
import { CartProvider } from "./CartContext";

function App() {
  const [loading, setLoading] = useState(true);
  const [dots, setDots] = useState(0);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setDots((prev) => (prev < 4 ? prev + 1 : 4));
      }, 500);

      const timer = setTimeout(() => {
        setLoading(false);
        clearInterval(interval);
      }, 3000);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [loading]);

  if (loading) {
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>Booking System</h1>
        <div style={styles.dotsContainer}>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                ...styles.dot,
                backgroundColor: i <= dots ? "white" : "transparent",
              }}
            />
          ))}
        </div>
        <p style={styles.text}>Loading...</p>
      </div>
    );
  }

  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<FrontPage />} />
          <Route path="/vehicle" element={<VehiclePage />} />
          <Route path="/snacks" element={<SnackPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/dress-search" element={<DressSearchPage />} />
          <Route path="/women-dresses" element={<WomenDressesPage />} />
          <Route path="/men-dresses" element={<MenDressesPage />} />
          <Route path="/dress-details/:id" element={<DressDetailsPage />} />
  
        </Routes>
      </Router>
    </CartProvider>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1e3a8a, #10b981)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "20px",
  },
  dotsContainer: {
    display: "flex",
    gap: "15px",
  },
  dot: {
    width: "25px",
    height: "25px",
    borderRadius: "50%",
    border: "2px solid white",
    transition: "background-color 0.3s ease",
  },
  text: {
    marginTop: "20px",
    fontSize: "18px",
  },
};

export default App;
