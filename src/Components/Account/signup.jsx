import React, { useState } from "react";
import "./Account.css";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Signup = ({ darkMode }) => {
  // State variables for user input
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMatch, setPasswordMatch] = useState(true);

  const navigate = useNavigate();

  // Real-time confirm password check
  const handleConfirmPassword = (e) => {
    setConfirmPassword(e.target.value);
    setPasswordMatch(e.target.value === password);
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Required field validation
    if (!fullName || !username || !email || !password || !confirmPassword) {
      alert("Please fill in all fields!");
      return;
    }

    // ✅ Password match check
    if (!passwordMatch) {
      alert("Passwords do not match!");
      return;
    }

    // ✅ Get existing users from localStorage
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Duplicate email/username check
    const emailExists = existingUsers.find(user => user.email === email);
    const usernameExists = existingUsers.find(user => user.username === username);

    if (emailExists) {
      alert("Email already exists! Please use a different email.");
      return;
    }

    if (usernameExists) {
      alert("Username already exists! Please choose a different username.");
      return;
    }

    // ✅ Create new user object
    const newUser = {
      fullName,
      username,
      email,
      password,
      tasks: [], // future dashboard tasks
    };

    // ✅ Save new user in localStorage
    localStorage.setItem("users", JSON.stringify([...existingUsers, newUser]));

    // ✅ Success message
    alert("Your account has been registered successfully!");

    // ✅ Redirect to login
    navigate("/login");
  };

  return (
    <div className={darkMode ? "signup-page dark" : "signup-page"}>
      <div className="signup-card">
        <h1 className="signup-title">
          <span className="brand-color"><span>Smart</span>Task</span>
        </h1>
        <h3 className="signup-subtitle">Create Your Account</h3>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <div className="input-container">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <label>Username</label>
          <div className="input-container">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
            />
          </div>

          <label>Password</label>
          <div className="input-container">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <label>Confirm Password</label>
          <div
            className="input-container"
            style={{ borderColor: passwordMatch ? "" : "red" }}
          >
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={handleConfirmPassword}
            />
          </div>
          {!passwordMatch && (
            <small className="error-text">Passwords do not match!</small>
          )}

          <button type="submit" className="create-btn">
            Create Account
          </button>
        </form>

        <p className="bottom-text">
          Already have an account?{" "}
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;