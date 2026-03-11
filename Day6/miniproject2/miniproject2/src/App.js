import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";

function NameDisplay() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Name Display App</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
        style={{ padding: "8px", fontSize: "16px" }}
      />

      <h2>Your Name: {name}</h2>
    </div>
  );
}

export default NameDisplay;