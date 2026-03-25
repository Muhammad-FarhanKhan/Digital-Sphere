import React, { useEffect, useState } from "react";
import "../Navbar/navbar.css";
import { FaMoon, FaSun } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";



function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const [currentUser, setCurrentUserState] = useState(getCurrentUser());

  useEffect(() => {
    // Function to update user
    const handleAuthChange = () => {
      setCurrentUserState(getCurrentUser());
    };

    // Listen for changes
    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("authChanged", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("authChanged", handleAuthChange);
    };
  }, []);

  return (

<nav className="navbar">
      <div className="nav-left">
        <h2>
          Smart<span>Task</span>
        </h2>
      </div>

      <div className="nav-center"></div>

      <div className="nav-right">
        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? (
            <FaSun className="sun-icon" />
          ) : (
            <FaMoon className="moon-icon" />
          )}
        </button>

        {/* Show username only if logged in */}
        {currentUser && (
          <button
            className="username"
            id="username"
            onClick={() => navigate("/dashboard")}
          >
            {currentUser.username}
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
