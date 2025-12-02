import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js"; // 확장자 반드시 포함

const root = createRoot(document.getElementById("root"));
root.render(<App />);
