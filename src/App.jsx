import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CareerPaths from "./pages/CareerPaths";
import CareerDetail from "./pages/CareerDetail";
import Counsellors from "./pages/Counsellors";
import Resources from "./pages/Resources";
import Login from "./pages/Login";

import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/careerpaths" element={<CareerPaths />} />
        <Route path="/career/:id" element={<CareerDetail />} />
        <Route path="/counsellors" element={<Counsellors />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>

      {/* Chatbot visible on all pages */}
      <Chatbot />
    </BrowserRouter>
  );
}
