import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Layout from "./components/Layout";

// 🎨 COLORS CHANGE KARO YAHAN SE — BILKUL EASY!
export const COLORS = {
  // Background colors
  pageBg: "#0f0f13",          // Main page background
  cardBg: "#1c1c28",          // Cards background
  inputBg: "#2a2a3d",         // Input fields background

  // Main accent colors
  primary: "#a78bfa",         // Purple (main color)
  secondary: "#60a5fa",       // Blue
  success: "#34d399",         // Green

  // Text colors
  textMain: "#ffffff",        // Main text
  textMuted: "#6b7280",       // Light grey text

  // Priority colors
  high: "#f87171",            // Red
  medium: "#fbbf24",          // Yellow
  low: "#34d399",             // Green
};

function App() {
  // 🎨 Background color global apply hoga
  document.body.style.background = COLORS.pageBg;
  document.body.style.color = COLORS.textMain;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Layout checks for Auth Token internally now, preventing staleness! */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;