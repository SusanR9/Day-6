import logo from './logo.svg';
import './App.css';

import React, { useState } from "react";

function LightToggle() {
  const [light, setLight] = useState(false);

  const toggleLight = () => {
    setLight(!light);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{light ? "Light ON 💡" : "Light OFF 🔌"}</h2>

      <button onClick={toggleLight}>
        Toggle Light
      </button>
    </div>
  );
}

export default LightToggle;