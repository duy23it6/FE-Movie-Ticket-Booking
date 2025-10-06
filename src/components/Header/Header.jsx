import React from "react";
import "../../App.css";

export default function Header({ nav }) {
  return (
    <div className="header">
      <div className="menu">
        <img
          src="/src/assets/logo.png"
          alt="logo"
        />
        {nav.map((i) => (
          <a href="#" key={i}>
            {i}
          </a>
        ))}
      </div>

      <div className="btn">
        <button className="login">Login</button>
        <button className="register">Register</button>
      </div>
    </div>
  );
}
