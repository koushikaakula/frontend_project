import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Admin from "./pages/Admin";
import Lender from "./pages/Lender";
import Borrower from "./pages/Borrower";
import Analyst from "./pages/Analyst";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/lender" element={<Lender />} />
        <Route path="/borrower" element={<Borrower />} />
        <Route path="/analyst" element={<Analyst />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
