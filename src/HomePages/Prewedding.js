import React from "react";
import { FaHeart, FaCamera, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../../src/Assets/logo.jpeg"; // small logo for text section

export default function PreweddingSection() {
  const navigate = useNavigate();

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
      marginBottom: "20px",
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
    row: {
      display: "grid",
      gap: "20px",
      marginBottom: "20px",
    },
    oneImageRow: {
      gridTemplateColumns: "1fr",
    },
    twoImageRow: {
      gridTemplateColumns: "repeat(2, 1fr)",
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
      objectFit: "cover",
      transition: "transform 0.5s ease",
    },
    button: {
      marginTop: "40px",
      padding: "15px 35px",
      fontSize: "18px",
      fontWeight: "600",
      color: "#fff",
      background: "linear-gradient(90deg, #ff512f, #dd2476, #24c6dc)",
      border: "none",
      borderRadius: "50px",
      cursor: "pointer",
      boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
      transition: "all 0.4s ease",
    },
  };

  const images = [
    "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg",
    "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg",
    "https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg",
    "https://images.pexels.com/photos/2340878/pexels-photo-2340878.jpeg",
    "https://images.pexels.com/photos/169203/pexels-photo-169203.jpeg",
    "https://images.pexels.com/photos/28209082/pexels-photo-28209082.jpeg",
    "https://images.pexels.com/photos/936554/pexels-photo-936554.jpeg",
    "https://images.pexels.com/photos/6056449/pexels-photo-6056449.jpeg",
    "https://images.pexels.com/photos/3444499/pexels-photo-3444499.jpeg",
  ];

  return (
    <section style={styles.section}>
      {/* Heading */}
      <div style={styles.heading}>
        <FaHeart style={styles.icon} />
        PreWedding • Clicks • Watch Out
        <FaCamera style={styles.icon} />
        <FaEye style={styles.icon} />
      </div>

      {/* Enhanced Pre-Wedding Text */}
      <div
        style={{
          maxWidth: "800px",
          margin: "30px auto 40px",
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
        Celebrate your love story with my pre-wedding photoshoots. I offer affordable packages with high-quality photography, capturing romantic and candid moments. You choose any location you desire, and I’ll create magical memories for you.
      </div>

      {/* Custom Rows */}
      <div>
        {images.map((src, index) => {
          const isSingleRow = index % 3 === 0;
          const rowStyle = isSingleRow
            ? { ...styles.row, ...styles.oneImageRow }
            : { ...styles.row, ...styles.twoImageRow };

          if (isSingleRow) {
            return (
              <div key={index} style={rowStyle}>
                <div
                  style={styles.imageBox}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <img src={src} alt={`Gallery ${index}`} style={styles.image} />
                </div>
              </div>
            );
          } else if (index % 3 === 1) {
            return (
              <div key={index} style={rowStyle}>
                {[images[index], images[index + 1]].map((twoSrc, subIndex) => (
                  <div
                    key={subIndex}
                    style={styles.imageBox}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    <img
                      src={twoSrc}
                      alt={`Gallery ${index + subIndex}`}
                      style={styles.image}
                    />
                  </div>
                ))}
              </div>
            );
          } else {
            return null;
          }
        })}
      </div>

      {/* Back to Home Button */}
      <button
        style={styles.button}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.3)";
        }}
        onClick={() => navigate("/")}
      >
        ⬅ Back to Home
      </button>
    </section>
  );
}
