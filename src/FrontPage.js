import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";
import dresses from "./dresses.jpg";
import vehicles from "./car.jpg";
import snacks from "./snacks.jpg";
import logo from "./logossr.jpg";
import cart from "./cart.jpg";

function FrontPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [loggedInRole, setLoggedInRole] = useState(null);
  const navigate = useNavigate();

  const handleSnackClick = () => navigate("/snacks");
  const handleVehicleClick = () => navigate("/vehicle");
  const handleCartClick = () => navigate("/cart");
  const handleLoginClick = () => setShowLogin(true);
  const handleDressClick = () => navigate("/dress-search");

  const handleLoginSuccess = (role) => {
    setShowLogin(false);
    setLoggedInRole(role);
  };

  return (
    <>
      <div style={styles.container}>
        <div style={{ ...styles.header, position: "relative" }}>
          <h1 style={styles.heading}>RIDE SNACK STYLE</h1>
          <style>
            {`
              @keyframes floatLogo {
                0% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
                100% { transform: translateY(0); }
              }
            `}
          </style>
          <img
            src={logo}
            alt="App icon"
            style={{
              position: "absolute",
              top: "30px",
              left: "50px",
              width: "100px",
              height: "100px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(137, 255, 175, 0.56)",
              animation: "floatLogo 2s ease-in-out infinite",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {loggedInRole === "customer" && (
              <img
                src={cart}
                alt="Cart"
                style={styles.cartIcon}
                onClick={handleCartClick}
              />
            )}
            {!showLogin && (
              <button style={styles.loginButton} onClick={handleLoginClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black">
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                </svg>
                Login
              </button>
            )}
          </div>
        </div>

        <div style={styles.content}>
          <p style={styles.text}>Choose what you want to book:</p>
          <div style={styles.imageRow}>
            <div style={styles.imageBlock}>
              <img src={dresses} alt="Dress" style={styles.image} />
              <button style={styles.btn} onClick={handleDressClick}>Dress</button>
            </div>
            <div style={styles.imageBlock}>
              <img src={vehicles} alt="Vehicle" style={styles.image} />
              <button style={styles.btn} onClick={handleVehicleClick}>Vehicle</button>
            </div>
            <div style={styles.imageBlock}>
              <img src={snacks} alt="Snacks" style={styles.image} />
              <button style={styles.btn} onClick={handleSnackClick}>Snacks</button>
            </div>
          </div>
        </div>
      </div>

      {showLogin && (
        <div style={styles.loginOverlay}>
          <LoginForm onSuccess={handleLoginSuccess} onCancel={() => setShowLogin(false)} />
        </div>
      )}
    </>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    color: "white",
    textAlign: "center",
  },
  header: {
    display: "flex",
    background: "linear-gradient(135deg, #1e3a8a, #10b981)",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  heading: {
    fontSize: "5.5rem",
    marginBottom: "20px",
    marginTop: "25px",
    marginLeft: "130px",
    width: "100%",
    marginRight: "200px",
  },
  cartIcon: {
    width: "100px",
    height: "100px",
    cursor: "pointer",
    borderRadius: "8px",
    marginRight: "5px",
  },
  loginButton: {
    padding: "15px 20px",
    fontSize: "1.5rem",
    borderRadius: "8px",
    border: "black",
    backgroundColor: "white",
    color: "black",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontWeight: "bold",
    marginLeft: "5px",
     marginRight:"20px",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
  },
  text: {
    fontSize: "2.7rem",
    marginBottom: "30px",
  },
  imageRow: {
    display: "flex",
    justifyContent: "center",
    gap: "100px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  imageBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  image: {
    width: "300px",
    height: "350px",
    objectFit: "contain",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    marginBottom: "15px",
  },
  btn: {
    padding: "15px 25px",
    fontSize: "1.3rem",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #1e3a8a, #10b981)",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  loginOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
};

export default FrontPage;
