import React from "react";
import { createRoot } from "react-dom/client";
import { ReactLenis } from "lenis/react";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ReactLenis root options={{ lerp: 0.09 }}>
      <App />
    </ReactLenis>
  </React.StrictMode>
);
