// src/components/SimpleNav.jsx
import React, { useState, useRef, useEffect } from "react";
import { Box } from "@dentsu-ui/components";
import { Link } from "react-router-dom";

export default function SimpleNav() {
  const headerHeight = 56;
  const [open, setOpen] = useState(null); // "projects" | "health" | null
  const navRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) setOpen(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Box
      as="header"
      style={{
        background: "#0f1114",
        height: headerHeight,
        display: "flex",
        alignItems: "center",
        position: "relative",
        boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
        zIndex: 1000,
        padding: "0 16px",
      }}
    >
      {/* Brand */}
      <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: "#fff", fontWeight: 800, letterSpacing: 1 }}>DENTSU</span>
        <span style={{ color: "rgba(255,255,255,0.6)" }}>•</span>
        <Link
          to="/home"
          style={{ color: "#fff", textDecoration: "none", marginLeft: 8, fontWeight: 600 }}
        >
          
        </Link>
      </Box>

      {/* Center nav */}
      <nav
        ref={navRef}
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 24,
          alignItems: "center",
          height: headerHeight,
          zIndex: 1100,
        }}
      >
        {/* Projects dropdown */}
        <div style={{ position: "relative" }}>
          <button
            aria-haspopup="true"
            aria-expanded={open === "projects"}
            onClick={() => setOpen(open === "projects" ? null : "projects")}
            style={navButton(open === "projects")}
          >
            Projects
          </button>
          {open === "projects" && (
            <div style={menuList}>
              <Link to="/projects/adh" style={menuItem} onClick={() => setOpen(null)}>
                Create Project in ADH
              </Link>
              <Link to="/projects/aa" style={menuItem} onClick={() => setOpen(null)}>
                Create Project in AA
              </Link>
              <Link to="/history" style={menuItem} onClick={() => setOpen(null)}>
                View History
              </Link>
            </div>
          )}
        </div>

        {/* Health dropdown */}
        <div style={{ position: "relative" }}>
          <button
            aria-haspopup="true"
            aria-expanded={open === "health"}
            onClick={() => setOpen(open === "health" ? null : "health")}
            style={navButton(open === "health")}
          >
            Health Check
          </button>
          {open === "health" && (
            <div style={menuList}>
              <Link to="/health/adh" style={menuItem} onClick={() => setOpen(null)}>
                ADH Health Check
              </Link>
              <Link to="/health/aa" style={menuItem} onClick={() => setOpen(null)}>
                AA Health Check
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Logout */}
      <Box style={{ marginLeft: "auto" }}>
        <Link to="/login" style={{ color: "#fff", textDecoration: "underline" }}>
          Logout
        </Link>
      </Box>
    </Box>
  );
}

// Styles
const navButton = (active) => ({
  background: "transparent",
  color: active ? "#ffd35c" : "#ffffff",
  border: "none",
  padding: "8px 12px",
  cursor: "pointer",
  fontSize: 15,
  letterSpacing: 0.4,
  fontWeight: 700,
});

const menuList = {
  position: "absolute",
  top: 44,
  left: "50%",
  transform: "translateX(-50%)",
  background: "#2b2640",
  borderRadius: 8,
  boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
  minWidth: 220,
  padding: 6,
  display: "flex",
  flexDirection: "column",
  gap: 6,
  zIndex: 2000,
  pointerEvents: "auto",
};

const menuItem = {
  color: "#f1eefe",
  padding: "10px 16px",
  textDecoration: "none",
  display: "block",
};
