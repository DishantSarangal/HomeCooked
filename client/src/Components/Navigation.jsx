import React from "react";
import {
  FiHome,
  FiShoppingBag,
  FiCoffee,
  FiUser,
  FiShoppingCart,
  FiLogOut,
  FiUserPlus
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import "./Navigation.css";

export default function Navigation({ isLoggedIn }) {
  const menuItems = [
    { id: "home", icon: <FiHome />, color: "#3a3a3a", path: "/" },
    { id: "shop", icon: <FiShoppingBag />, color: "#3a3a3a", path: "/shop" },
    { id: "chef", icon: <FiCoffee />, color: "#3a3a3a", path: "/chef" },
    {
      id: "profile",
      icon: <FiUser />,
      color: "#3a3a3a",
      path: isLoggedIn ? "/dashboard" : "/signin", // ✅ condition added
    },
    { id: "cart", icon: <FiShoppingCart />, color: "#ef4444", path: "/cart" },
    {
      id: "register",
      icon: <FiUserPlus />,
      color: "#3a3a3a",
      path: "/register",
    },
  ];

  return (
    <div className="sidebar">
      <div className="menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
            style={({ isActive }) => ({
              backgroundColor: isActive ? item.color : "transparent",
            })}
          >
            {item.icon}
          </NavLink>
        ))}
      </div>

      <div className="menu-item logout">
        <FiLogOut />
      </div>
    </div>
  );
}
