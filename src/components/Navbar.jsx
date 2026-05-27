import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        background: "#2874f0",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
        position: "sticky",
        top: "0",
      }}
    >
      {/* Logo */}
      <h2>ShopEasy</h2>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search products..."
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "5px",
          border: "none",
          outline: "none",
        }}
      />

      {/* Menu */}
      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          About
        </Link>

        <Link
          to="/products"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Products
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;