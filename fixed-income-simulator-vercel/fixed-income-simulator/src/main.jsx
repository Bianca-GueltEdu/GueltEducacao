import React from "react";
import { createRoot } from "react-dom/client";
import FixedIncomePortfolioSimulator from "./FixedIncomePortfolioSimulator.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FixedIncomePortfolioSimulator />
  </React.StrictMode>
);
