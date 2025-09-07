import React, { useEffect } from "react";
import { FaHeart, FaCamera, FaEye, FaHome } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import logo from "../../src/Assets/logo.jpeg"; // optional logo for text section

export default function EngagementSection() {
  const styles = {
    section: {
      marginTop: "120px",
      padding: "40px 20px",
      textAlign: "center",
      fontFamily: "'Poppins', sans-serif",
    },
    heading: {
      fontSize: "36px",
      fontWeight: "700",
      background: "linear-gradient(90deg, #ff512f, #dd2476, #24c6dc)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "15px",
      flexWrap: "wrap",
      textShadow: "0 3px 8px rgba(0,0,0,0.3)",
    },
    icon: {
      fontSize: "32px",
      color: "#fff",
      background: "linear-gradient(90deg, #60a5fa, #c084fc, #f472b6)",
      borderRadius: "50%",
      padding: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
    },
    gallery: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "25px",
      marginTop: "30px",
    },
    imageBox: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "20px",
      boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
      cursor: "pointer",
      transition: "transform 0.4s ease, box-shadow 0.4s ease",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.5s ease",
      display: "block",
    },
    frame: {
      position: "absolute",
      top: "10px",
      left: "10px",
      right: "10px",
      bottom: "10px",
      border: "4px solid rgba(255,255,255,0.7)",
      borderRadius: "18px",
      zIndex: 2,
      pointerEvents: "none",
    },
    shapeCircle: {
      borderRadius: "50%",
      overflow: "hidden",
    },
    shapeHexagon: {
      clipPath: "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
      overflow: "hidden",
    },
    shapeDiagonal: {
      clipPath: "polygon(0 10%, 100% 0, 100% 90%, 0 100%)",
      overflow: "hidden",
    },
    homeBtn: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      marginTop: "50px",
      padding: "14px 36px",
      fontSize: "20px",
      fontWeight: "600",
      color: "#fff",
      background:
        "linear-gradient(90deg, #ff512f, #dd2476, #24c6dc, #00f7ff, #ff512f)",
      backgroundSize: "300% 300%",
      border: "none",
      borderRadius: "40px",
      textDecoration: "none",
      cursor: "pointer",
      boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      animation: "shine 6s linear infinite",
    },
  };

  const images = [
    "https://images.unsplash.com/photo-1511314766704-a02a2356d128?q=80&w=849&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560307133-c9e095bd2f52?q=80&w=327&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1598976701972-40f0bf429d9f?q=80&w=387&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496285416008-dfb54bbaedff?q=80&w=870&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529519195486-16945f0fb37f?q=80&w=387&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514432433435-ce2c7903dfba?q=80&w=387&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1629751450989-c3aa81267f7a?q=80&w=387&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1676690611480-38582b52220f?q=80&w=870&auto=format&fit=crop",
  ];

  const shapes = [
    styles.imageBox,
    { ...styles.imageBox, ...styles.shapeCircle },
    { ...styles.imageBox, ...styles.shapeHexagon },
    { ...styles.imageBox, ...styles.shapeDiagonal },
  ];

  useEffect(() => {
    const styleSheet = document.styleSheets[0];
    const keyframes = `
      @keyframes shine {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
    `;
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }, []);

  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <section style={styles.section}>
      {/* Stylish Heading with Icons */}
      <div style={styles.heading}>
        <FaHeart style={styles.icon} />
        Engagement • Clicks • Watch Out
        <FaCamera style={styles.icon} />
        <FaEye style={styles.icon} />
      </div>

      {/* Enhanced Engagement Text */}
      <div
        style={{
          maxWidth: "800px",
          margin: "20px auto 40px",
          fontSize: "clamp(16px, 4vw, 18px)",
          lineHeight: "1.8",
          textAlign: "center",
          color: "#fff",
          background: "linear-gradient(135deg, #ff6a00, #ee0979)",
          padding: "25px 20px",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
          position: "relative",
        }}
      >
        <img
          src={logo}
          alt="logo"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            position: "absolute",
            top: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            border: "3px solid #fff",
          }}
        />
        I capture your beautiful engagement moments with care and creativity. My engagement photography packages are available at the best rates, ensuring you get stunning memories without stretching your budget. Any location you love, I’ll be there to make it special.
      </div>

      {/* Image Grid */}
      <div style={styles.gallery}>
        {images.map((src, index) => {
          const boxStyle = shapes[index % shapes.length];
          return (
            <div
              key={index}
              style={boxStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.08) rotate(1deg)";
                e.currentTarget.style.boxShadow =
                  "0 10px 28px rgba(0,0,0,0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(0,0,0,0.5)";
              }}
            >
              <img src={src} alt={`Gallery ${index}`} style={styles.image} />
              <div style={styles.frame}></div>
            </div>
          );
        })}
      </div>

      {/* Home Button */}
      <Link to="/" style={styles.homeBtn}>
        <FaHome />
        Back to Home
      </Link>
    </section>
  );
}
