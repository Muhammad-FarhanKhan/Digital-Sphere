import React, { useState } from "react";
import "../Account/Account.css";
import { FaLock } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { getUsers, saveUsers } from "../utils/auth";

const UpdatePassword = ({ darkMode }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMatch, setPasswordMatch] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const { email } = location.state || {}; // get email passed from ForgotPassword

  const handleConfirmPassword = (e) => {
    setConfirmPassword(e.target.value);
    setPasswordMatch(e.target.value === password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      alert("Please fill in both fields!");
      return;
    }

    if (!passwordMatch) {
      alert("Passwords do not match!");
      return;
    }

    const users = getUsers();
    const userIndex = users.findIndex(u => u.email === email);

    if (userIndex !== -1) {
      users[userIndex].password = password;
      saveUsers(users);
      alert("Password updated successfully!");
      navigate("/login");
    } else {
      alert("Something went wrong! User not found.");
    }
  };

  return (
    <div className={darkMode ? "signup-page dark" : "signup-page"}>
      <div className="signup-card">
        <h1 className="signup-title">
          <span className="brand-color"><span>Smart</span>Task</span>
        </h1>
        <h3 className="signup-subtitle">Update Password</h3>

        <form onSubmit={handleSubmit}>
          <label>New Password</label>
          <div className="input-container">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <label>Confirm Password</label>
          <div className="input-container" style={{ borderColor: passwordMatch ? "" : "red" }}>
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={handleConfirmPassword}
              required
            />
          </div>

          {!passwordMatch && <small className="error-text">Passwords do not match!</small>}

          <button type="submit" className="create-btn">Update Password</button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;