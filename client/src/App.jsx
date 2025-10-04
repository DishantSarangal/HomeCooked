import React, { useState } from "react";
import "./App.css";
import Navigation from "./Components/Navigation";
import Home from "./Components/Home";
import Signin from "./Components/Signin";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Newuser from "./Components/Newuser";
import Shop from "./Components/Shop";
import UserDashboard from "./Components/UserDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Navigation isLoggedIn={isLoggedIn} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/chef" element={<UserDashboard />} />
        <Route path="/register" element={<Newuser />} />
      </Routes>
    </Router>
  );
}

export default App;
