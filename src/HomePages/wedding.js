import React from "react";
import { FaRing, FaCameraRetro, FaSmile } from "react-icons/fa";
import logo from "../../src/Assets/logo.jpeg"; // small logo for text section

export default function WeddingSection() {
  const styles = {
    section: {
      marginTop: "120px",
      padding: "40px 20px",
      textAlign: "center",
      fontFamily: "'Poppins', sans-serif",
    },
    heading: {
      fontSize: "32px",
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
      background: "linear-gradient(90deg, #f59e0b, #ef4444, #ec4899)",
      borderRadius: "50%",
      padding: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
    },
    gallery: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px",
    },
    imageBox: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "16px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
      cursor: "pointer",
      transition: "transform 0.3s ease",
    },
    image: {
      width: "100%",
      height: "100%",
      borderRadius: "16px",
      display: "block",
      objectFit: "cover",
      transition: "transform 0.5s ease",
    },
    buttonContainer: {
      marginTop: "40px",
      display: "flex",
      justifyContent: "center",
    },
    button: {
      background:
        "linear-gradient(90deg, #ff7eb3, #ff758c, #ff7eb3, #ff758c)",
      backgroundSize: "300% 300%",
      color: "#fff",
      padding: "14px 36px",
      fontSize: "18px",
      fontWeight: "600",
      border: "none",
      borderRadius: "30px",
      cursor: "pointer",
      boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
      transition: "all 0.4s ease",
      animation: "gradientMove 6s infinite",
    },
  };

  React.useEffect(() => {
    const styleSheet = document.styleSheets[0];
    const keyframes = `
      @keyframes gradientMove {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
    `;
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }, []);

  const images = [
    "https://cdn.pixabay.com/photo/2023/01/25/20/22/church-7744547_960_720.jpg",
    "https://images.pexels.com/photos/11118954/pexels-photo-11118954.jpeg",
    "https://images.pexels.com/photos/5589840/pexels-photo-5589840.jpeg",
    "https://images.pexels.com/photos/33684775/pexels-photo-33684775.jpeg",
    "https://images.pexels.com/photos/31832650/pexels-photo-31832650.jpeg",
    "https://images.pexels.com/photos/31429060/pexels-photo-31429060.jpeg",
    "https://images.pexels.com/photos/30657139/pexels-photo-30657139.jpeg",
    "https://images.pexels.com/photos/31429066/pexels-photo-31429066.jpeg",
  ];

  return (
    <section style={styles.section}>
      {/* Heading */}
      <div style={styles.heading}>
        <FaRing style={styles.icon} />
        Wedding • Moments • Forever
        <FaCameraRetro style={styles.icon} />
        <FaSmile style={styles.icon} />
      </div>

      {/* Enhanced Wedding Text */}
      <div
        style={{
          maxWidth: "800px",
          margin: "30px auto 40px",
          fontSize: "clamp(16px, 4vw, 18px)",
          lineHeight: "1.8",
          textAlign: "center",
          color: "#fff",
          background: "linear-gradient(135deg, #ff416c, #ff4b2b)",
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
        Make your big day unforgettable! My wedding photography packages cover full-day shoots at the best rates, delivering premium quality without compromise. Wherever your wedding is, I will be there to capture every special moment.
      </div>

      {/* Gallery Grid */}
      <div style={styles.gallery}>
        {images.map((src, index) => (
          <div
            key={index}
            style={styles.imageBox}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <img src={src} alt={`Wedding ${index}`} style={styles.image} />
          </div>
        ))}
      </div>

      {/* Back to Home Button */}
      <div style={styles.buttonContainer}>
        <button
          style={styles.button}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          onClick={() => (window.location.href = "/")}
        >
          ⬅ Back to Home
        </button>
      </div>
    </section>
  );
}
