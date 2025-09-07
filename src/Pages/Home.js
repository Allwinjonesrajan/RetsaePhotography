import React from "react";
import { Link } from "react-router-dom";
import Gallery from "./Gallery";
import About from "./About";
import Contact from "./Contact";

export default function Home() {
  const buttonStyle = {
    display: "inline-block",
    padding: "12px 28px",
    fontSize: "18px",
    fontWeight: "600",
    borderRadius: "40px",
    background: "linear-gradient(90deg, #ff512f, #dd2476, #24c6dc)",
    color: "white",
    textDecoration: "none",
    boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    margin: "10px",
    minWidth: "180px", // same width for all buttons
    textAlign: "center",
  };

  const heroStyles = {
    hero: {
      position: "relative",
      width: "100%",
      minHeight: "60vh",
      backgroundImage:
        "url('https://images-cdn.easyweddings.com.au/s3/prod-ew-image-global-v2/release/ImageUploader/Lorne-Beach-Pavilion-6777-P1728536-1927240646.jpg?quality=80&format=jpg&mode=crop&autorotate=true&crop=0,0,0,0&width=1620')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      color: "white",
      overflow: "hidden",
      fontFamily: "'Poppins', sans-serif",
      marginTop: "60px",
    },
    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.7))",
      zIndex: 1,
    },
    content: {
      position: "relative",
      zIndex: 2,
      padding: "20px",
      maxWidth: "800px",
      margin: "0 auto",
    },
    quote: {
      fontWeight: "700",
      background:
        "linear-gradient(90deg, #ff007f, #ffcc00, #00f7ff, #00ff85, #ff007f)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textShadow: "0 3px 12px rgba(0,0,0,0.8)",
      marginBottom: "20px",
      animation: "shine 6s linear infinite",
      backgroundSize: "300% 300%",
    },
    subtext: {
      fontSize: "18px",
      fontStyle: "italic",
      color: "#f3f4f6",
      textShadow: "0 2px 6px rgba(0,0,0,0.8)",
      letterSpacing: "1px",
    },
  };

  return (
    <div>
      <style>{`
        @keyframes shine {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hero-section { min-height: 60vh; }
        .quote-text { font-size: 40px; line-height: 1.3; }
        .button-group { display: flex; justify-content: center; flex-wrap: wrap; gap: 15px; }

        @media (max-width: 640px) {
          .hero-section { min-height: 45vh; padding: 10px; }
          .quote-text { font-size: 22px; }
          .button-group { flex-direction: column; align-items: center; }
        }

        @media (min-width: 641px) and (max-width: 1024px) {
          .hero-section { min-height: 55vh; }
          .quote-text { font-size: 30px; }
        }

        @media (min-width: 1025px) {
          .hero-section { min-height: 70vh; }
          .quote-text { font-size: 42px; }
        }
      `}</style>

      <section style={heroStyles.hero} className="hero-section">
        <div style={heroStyles.overlay}></div>
        <div style={heroStyles.content}>
          <h1 style={heroStyles.quote} className="quote-text">
            "Every love story is beautiful, but ours is my favorite."
          </h1>
          <p style={heroStyles.subtext}>
            Capturing moments of love, laughter, and forever promises 💍❤️
          </p>

          <div className="button-group" style={{ marginTop: "30px" }}>
            <Link to="/engagement" style={buttonStyle}>
              💍 Engagement
            </Link>
            <Link to="/prewedding" style={buttonStyle}>
              📸 Prewedding
            </Link>
            <Link to="/wedding" style={buttonStyle}>
              💒 Wedding
            </Link>
          </div>
        </div>
      </section>

      <Gallery />
      <About />
      <Contact />
    </div>
  );
}
