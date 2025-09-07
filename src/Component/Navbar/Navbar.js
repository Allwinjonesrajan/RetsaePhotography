// src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaInfoCircle, FaImages, FaEnvelope } from "react-icons/fa";
import logo from "../../Assets/logo.jpeg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [deviceSize, setDeviceSize] = useState("lg"); // sm | md | lg

  const navLinks = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Gallery", path: "/gallery", icon: <FaImages /> },
    { name: "Contact", path: "/contact", icon: <FaEnvelope /> },
  ];

  // Detect device size
  useEffect(() => {
    const updateDeviceSize = () => {
      if (window.matchMedia("(max-width: 640px)").matches) {
        setDeviceSize("sm");
      } else if (window.matchMedia("(max-width: 1024px)").matches) {
        setDeviceSize("md");
      } else {
        setDeviceSize("lg");
      }
    };

    updateDeviceSize();
    window.addEventListener("resize", updateDeviceSize);
    return () => window.removeEventListener("resize", updateDeviceSize);
  }, []);

  useEffect(() => {
    if (deviceSize === "lg") setIsOpen(false);
  }, [deviceSize]);

  const styles = {
    navbar: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      background: "linear-gradient(90deg, #ff512f, #dd2476, #24c6dc)",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding:
        deviceSize === "sm"
          ? "8px 12px"
          : deviceSize === "md"
          ? "10px 18px"
          : "14px 28px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.5)",
      zIndex: 1000,
      fontFamily: "'Poppins', sans-serif",
      boxSizing: "border-box",
    },
    left: {
      display: "flex",
      gap: "10px",
      alignItems: "center",
    },
    logo: {
      height: deviceSize === "sm" ? "32px" : deviceSize === "md" ? "44px" : "56px",
      width: deviceSize === "sm" ? "32px" : deviceSize === "md" ? "44px" : "56px",
      borderRadius: "50%",
      objectFit: "cover",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(0,0,0,0.35)",
    },
    brand: {
      fontSize: deviceSize === "sm" ? "13px" : deviceSize === "md" ? "18px" : "22px",
      fontWeight: 800,
      background: "linear-gradient(90deg, #fff, #facc15, #f472b6, #60a5fa)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textShadow: "0 2px 6px rgba(0,0,0,0.25)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    menu: {
      display: deviceSize === "lg" ? "flex" : "none",
      gap: deviceSize === "md" ? "12px" : "18px",
      alignItems: "center",
    },
    link: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: deviceSize === "sm" ? "6px 8px" : "6px 12px",
      fontSize: deviceSize === "sm" ? "13px" : "16px",
      fontWeight: 700,
      textDecoration: "none",
      borderRadius: "10px",
      transition: "transform 0.18s ease, box-shadow 0.18s ease",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      background: "linear-gradient(90deg, #fff, #facc15, #f472b6, #60a5fa)",
    },
    togglerBtn: {
      width: deviceSize === "sm" ? 34 : 44,
      height: deviceSize === "sm" ? 34 : 44,
      borderRadius: 8,
      border: "2px solid rgba(255,255,255,0.3)",
      background: "transparent",
      color: "white",
      display: deviceSize === "lg" ? "none" : "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: deviceSize === "sm" ? 18 : 22,
      boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    },
    dropdownWrap: {
      position: "absolute",
      top: deviceSize === "sm" ? "50px" : "68px",
      left: 0,
      width: "100%",
      overflow: "hidden",
      transition: "max-height 320ms ease, padding 320ms ease",
      zIndex: 999,
      display: deviceSize === "lg" ? "none" : "block",
    },
    dropdown: (open) => ({
      background: "linear-gradient(180deg, #24c6dc, #dd2476, #ff512f)",
      borderRadius: "0 0 12px 12px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
      padding: open ? "14px 16px" : "0 12px",
      maxHeight: open ? "400px" : "0px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      alignItems: "center",
    }),
    dropdownLink: {
      width: "92%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      padding: "10px 12px",
      borderRadius: 10,
      textDecoration: "none",
      fontWeight: 700,
      fontSize: 16,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      background: "linear-gradient(90deg, #fff, #facc15, #f472b6, #60a5fa)",
      boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <Link to="/">
          <img src={logo} alt="Retsae logo" style={styles.logo} />
        </Link>
        <Link to="/" style={{ textDecoration: "none" }}>
          <div style={styles.brand}>RETSAE PHOTOGRAPHY</div>
        </Link>
      </div>

      <div style={styles.menu}>
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            style={styles.link}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            {link.icon} <span>{link.name}</span>
          </Link>
        ))}
      </div>

      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen((s) => !s)}
        style={styles.togglerBtn}
      >
        {isOpen ? "✖" : "☰"}
      </button>

      <div style={styles.dropdownWrap}>
        <div style={styles.dropdown(isOpen)}>
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              style={styles.dropdownLink}
              onClick={() => setIsOpen(false)}
            >
              {link.icon} <span>{link.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
