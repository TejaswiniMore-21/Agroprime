import React from "react";
import { useNavigate } from "react-router-dom";
import "../Css/AdminMain.css";
import logo from "../images/logo.jpg";

const AdminMain = () => {
  const navigate = useNavigate();

  const options = [
    { title: "Product Management", desc: "Add, edit, or remove products", icon: "🛒", path: "/ProductsOptions" },
    { title: "Order Management", desc: "Track and manage customer orders", icon: "📦", path: "/OrderOptions" },
    { title: "User Management", desc: "Manage registered users", icon: "👤", path: "/UserOptions" },
    { title: "Download CSV", desc: "Export data as CSV files", icon: "⬇️", path: "/CsvOptions" },
  ];

  return (
    <>
      <nav className="admin-navbar">
        <img src={logo} alt="Logo" className="logo" />
<div onClick={()=>navigate("/AdminMain")} className="nav-title">Admin Dashboard</div>
      </nav>

      <div className="dashboard-container">
        <h2>Welcome, Admin</h2>
        <div className="options-grid">
          {options.map((option) => (
            <div
              key={option.title}
              className="option-card"
              onClick={() => navigate(option.path)}
            >
              <div className="option-icon">{option.icon}</div>
              <h3>{option.title}</h3>
              <p>{option.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminMain;
