import React, { useState } from "react";
import "../Account/Account.css";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getUsers, setCurrentUser } from "../utils/auth";

const Login = ({ darkMode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!email || !password) {
      alert("Please fill in all fields!");
      return;
    }

    const users = getUsers();
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      // ✅ Save current user
      setCurrentUser(user);

      // 🔥 Navbar update instantly
      window.dispatchEvent(new Event("authChanged"));

      alert(`Welcome back, ${user.fullName}!`);
      navigate("/dashboard");
    } else {
      const emailExists = users.find((u) => u.email === email);

      if (!emailExists) {
        alert("No account found with this email!");
      } else {
        alert("Incorrect password!");
      }
    }
  };

  return (
    <div className={darkMode ? "signup-page dark" : "signup-page"}>
      <div className="signup-card">  
        <h1 className="signup-title">
          <span className="brand-color"><span>Smart</span>Task</span>
        </h1>
        <h3 className="signup-subtitle">Welcome Back!</h3>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <div className="input-container">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>Password</label>
          <div className="input-container" style={{ position: "relative" }}>
            <FaLock className="icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: "absolute", right: "10px", cursor: "pointer", color: "#2575fc" }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <p className="bottom-text" style={{ textAlign: "right", fontSize: "0.85rem", marginTop: "-10px", marginBottom: "10px" }}>
            <button
              className="login-btn"
              onClick={(e) => {
                e.preventDefault();
                navigate("/forgotpassword");
              }}
            >
              Forgot Password?
            </button>
          </p>

          <button type="submit" className="create-btn">Login</button>
        </form>

        <p className="bottom-text">
          Don’t have an account?{" "}
          <button className="login-btn" onClick={() => navigate("/signup")}>
            Signup
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;