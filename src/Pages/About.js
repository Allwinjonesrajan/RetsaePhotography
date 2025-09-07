import React from "react";
import easterimg from '../../src/Assets/easterimg.jpeg'

export default function About() {
  return (
    <div
      style={{
        paddingTop: "clamp(80px, 10vh, 130px)", // ✅ no overlap with navbar
        textAlign: "center",
        maxWidth: "95%",
        margin: "auto",
        padding: "16px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Title */}
      <h1
        style={{
          fontSize: "clamp(28px, 6vw, 54px)",
          fontWeight: "900",
          marginBottom: "20px",
          color: "#222", // ✅ plain dark color (removed gradient)
          textShadow: "2px 2px 8px rgba(0,0,0,0.1)",
          letterSpacing: "2px",
        }}
      >
        📸 Our Photography Team
      </h1>

      {/* Intro */}
      <p
        style={{
          fontSize: "clamp(14px, 2.5vw, 20px)",
          color: "#444",
          lineHeight: "1.9",
          marginBottom: "50px",
          maxWidth: "850px",
          marginInline: "auto",
          textShadow: "1px 1px 4px rgba(0,0,0,0.1)",
        }}
      >
        Welcome to{" "}
        <strong style={{ color: "#ff4b2b", fontWeight: "700" }}>
          Ratsae Photography
        </strong>
        ! We are a{" "}
        <span style={{ color: "#ff416c", fontWeight: "600" }}>passionate</span>{" "}
        and <span style={{ color: "#ff4b2b", fontWeight: "600" }}>creative</span>{" "}
        team dedicated to capturing your{" "}
        <span style={{ color: "#ff416c", fontWeight: "700" }}>
          cherished moments
        </span>{" "}
        with ❤️ precision and artistry. From{" "}
        <strong style={{ color: "#ff4b2b" }}>engagements</strong> to{" "}
        <strong style={{ color: "#ff416c" }}>weddings</strong>, we create{" "}
        timeless stories that will live forever ✨.
      </p>

      {/* Team Image */}
      <div style={{ marginBottom: "60px" }}>
        <img
          src={easterimg}
          alt="Our Team"
          style={{
            width: "95%",
            maxWidth: "720px",
            borderRadius: "25px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
            transition: "transform 0.4s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
      </div>

      {/* CEO Section */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(245,245,245,1))",
          padding: "clamp(20px, 5vw, 50px)",
          borderRadius: "25px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          marginBottom: "50px",
          transition: "transform 0.4s ease, box-shadow 0.4s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.03)";
          e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
        }}
      >
        <h2
          style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "700",
            marginBottom: "15px",
            background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          👨‍💼 Meet Our CEO
        </h2>
        <h3
          style={{
            fontSize: "clamp(20px, 3.5vw, 30px)",
            fontWeight: "800",
            color: "#ff4b2b",
            letterSpacing: "3px",
            marginBottom: "12px",
          }}
        >
          ✨ EASTER
        </h3>
        <p
          style={{
            fontSize: "clamp(14px, 2vw, 18px)",
            color: "#555",
            maxWidth: "720px",
            margin: "auto",
            lineHeight: "1.8",
          }}
        >
          Our CEO brings{" "}
          <span style={{ color: "#ff416c", fontWeight: "600" }}>vision</span>,{" "}
          <span style={{ color: "#ff4b2b", fontWeight: "600" }}>passion</span>,
          and leadership to Ratsae Photography. With years of expertise in{" "}
          <span style={{ color: "#ff416c", fontWeight: "600" }}>
            creative direction
          </span>
          , he ensures that every click tells a story worth remembering 💫.
        </p>
      </div>

      {/* Mission Section */}
      <p
        style={{
          fontSize: "clamp(14px, 2.3vw, 20px)",
          color: "#333",
          lineHeight: "1.9",
          marginTop: "30px",
          maxWidth: "850px",
          marginInline: "auto",
          background:
            "linear-gradient(90deg, rgba(255,65,108,0.1), rgba(255,75,43,0.1))",
          padding: "clamp(18px, 4vw, 28px)",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        🌟 Our mission is simple:{" "}
        <strong style={{ color: "#ff416c" }}>
          Transform every click into a story
        </strong>
        . With state-of-the-art equipment,{" "}
        <span style={{ color: "#ff4b2b", fontWeight: "600" }}>
          artistic perspectives
        </span>{" "}
        and a dedicated team, we deliver{" "}
        <span style={{ color: "#ff416c", fontWeight: "700" }}>
          photographs & films
        </span>{" "}
        that you will treasure for a lifetime. Because every moment deserves to
        shine 🌹.
      </p>
    </div>
  );
}
