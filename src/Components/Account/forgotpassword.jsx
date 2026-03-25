import React, { useState } from "react";
import "../Account/Account.css";
import { FaEnvelope, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../utils/auth";


const ForgotPassword = ({ darkMode }) => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !username) {
      alert("Please fill in both email and username!");
      return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.username === username);

    if (user) {
      alert("Email & username verified! You can update your password now.");
      navigate("/updatepassword", { state: { email } }); // pass email to update page
    } else {
      alert("No matching account found!");
    }
  };

  return (
    <div className={darkMode ? "signup-page dark" : "signup-page"}>
      <div className="signup-card">
        <h1 className="signup-title">
          <span className="brand-color"><span>Smart</span>Task</span>
        </h1>
        <h3 className="signup-subtitle">Forgot Password</h3>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <div className="input-container">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <label>Email</label>
          <div className="input-container">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="create-btn">Verify</button>
        </form>

        <p className="bottom-text">
          Remembered your password?{" "}
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;