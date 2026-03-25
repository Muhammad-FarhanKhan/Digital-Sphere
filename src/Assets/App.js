import React, { useState } from "react";
import "../Assets/App.css";
import Navbar from "../Components/Navbar/navbar";
import Dashboard from "../Components/Dashboard/dashboard";
import Signup from "../Components/Account/signup";
import Login from "../Components/Account/login";
import ForgotPassword from "../Components/Account/forgotpassword";
import UpdatePassword from "../Components/Account/updatepassword";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div className={darkMode ? "app dark" : "app"}>
        {/* Navbar always visible */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Routes */}
        <Routes>
           <Route path="/signup" element={<Signup darkMode={darkMode} />} />
            <Route path="/login" element={<Login darkMode={darkMode} />} />
            <Route path="/forgotpassword" element={<ForgotPassword darkMode={darkMode} />} />
            <Route path="/updatepassword" element={<UpdatePassword darkMode={darkMode}/>} />
  <Route path="/dashboard" element={<Dashboard darkMode={darkMode} />} />
  <Route path="*" element={<Signup darkMode={darkMode} />} /> 

        </Routes>
      </div>
    </Router>
  );
}

export default App;