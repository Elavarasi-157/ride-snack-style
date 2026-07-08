import React, { useState } from "react";

function LoginForm({ onSuccess, onCancel }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer"); // NEW
  const [error, setError] = useState("");

  const validatePassword = (pwd) => {
    const lengthValid = pwd.length >= 8;
    const hasNumber = /\d/.test(pwd);
    const hasChar = /[a-zA-Z]/.test(pwd);
    return lengthValid && hasNumber && hasChar;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.trim() === "") {
      setError("Username is required.");
      return;
    }

    if (!validatePassword(password)) {
      setError(
        "Password must be at least 8 characters long and include letters and numbers."
      );
      return;
    }

    console.log(`Logging in as ${role}:`, username);
    setError("");
    onSuccess(role); // SEND ROLE
  };

  return (
    <div style={{ position: "relative" }}>
      {/* Close Button */}
      <button
        onClick={onCancel}
        style={closeButtonStyle}
        aria-label="Close login form"
      >
        ✕
      </button>

      <form onSubmit={handleSubmit} style={formStyles.container}>
        <h2 style={formStyles.heading}>
          {role.charAt(0).toUpperCase() + role.slice(1)} Login
        </h2>

        {/* ROLE SELECT */}
        <label style={formStyles.label}>Login As:</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={formStyles.input}
        >
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </select>

        <label style={formStyles.label}>Username:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={formStyles.input}
          required
        />

        <label style={formStyles.label}>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={formStyles.input}
          required
        />

        {error && (
          <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>
        )}

        <button type="submit" style={formStyles.button}>
          Login
        </button>
      </form>
    </div>
  );
}

/* Styles */
const closeButtonStyle = {
  position: "absolute",
  top: "-20px",
  right: "-20px",
  backgroundColor: "#fff",
  border: "none",
  borderRadius: "50%",
  fontSize: "1.5rem",
  cursor: "pointer",
  boxShadow: "0 0 5px rgba(0,0,0,0.3)",
  width: "35px",
  height: "35px",
};

const formStyles = {
  container: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f0f4f8",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    color: "#333",
  },
  heading: {
    marginBottom: "20px",
    fontSize: "1.8rem",
    textAlign: "center",
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
  },
  input: {
    marginBottom: "15px",
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    fontSize: "1.2rem",
    backgroundColor: "#1e3a8a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default LoginForm;
