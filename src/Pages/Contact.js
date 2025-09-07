import React from "react";
import logo from '../../src/Assets/logo.jpeg'

export default function Contact() {
  return (
    <div
      style={{
        paddingTop: "80px",
        fontFamily: "'Poppins', sans-serif",
        background: "linear-gradient(135deg, #fceabb, #f8b500)",
        minHeight: "100vh",
        textAlign: "center",
        color: "#333",
      }}
    >
      {/* Instagram Section */}
      <h1 style={{ fontSize: "clamp(24px, 5vw, 36px)", marginBottom: "10px" }}>
        📸 Follow Me
      </h1>
      <a
        href="https://www.instagram.com/retsae_photography?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
        target="_blank"
        rel="noopener noreferrer"
        style={{
          textDecoration: "none",
          color: "#fff",
          background: "#E1306C",
          padding: "12px 24px",
          borderRadius: "25px",
          fontWeight: "600",
          fontSize: "18px",
          display: "inline-block",
          marginBottom: "15px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        👉 Instagram @retsae_photography
      </a>

      {/* WhatsApp Button */}
      <br />
      <a
        href="https://wa.me/919442526501"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          textDecoration: "none",
          color: "#fff",
          background: "#25D366",
          padding: "12px 24px",
          borderRadius: "25px",
          fontWeight: "600",
          fontSize: "18px",
          display: "inline-block",
          marginBottom: "30px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        💬 WhatsApp Me
      </a>

      {/* 3 Images in Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        <img
          src="https://images.pexels.com/photos/32906870/pexels-photo-32906870.jpeg"
          alt="gallery1"
          style={{
            width: "100%",
            maxWidth: "300px",
            height: "auto",
            borderRadius: "15px",
            boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
          }}
        />
        <img
          src="https://images.pexels.com/photos/30677131/pexels-photo-30677131.jpeg"
          alt="gallery2"
          style={{
            width: "100%",
            maxWidth: "300px",
            height: "auto",
            borderRadius: "15px",
            boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
          }}
        />
        <img
          src="https://images.pexels.com/photos/3692625/pexels-photo-3692625.jpeg"
          alt="gallery3"
          style={{
            width: "100%",
            maxWidth: "300px",
            height: "auto",
            borderRadius: "15px",
            boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
          }}
        />
      </div>

      {/* Logo Section */}
      <div style={{ marginBottom: "40px" }}>
        <img
          src={logo}
          alt="logo"
          style={{
            width: "120px",
            maxWidth: "150px",
            height: "auto",
            borderRadius: "50%",
            border: "5px solid #fff",
            boxShadow: "0px 6px 12px rgba(0,0,0,0.3)",
          }}
        />
        <h2
          style={{
            marginTop: "15px",
            fontSize: "clamp(20px, 4vw, 28px)",
            fontWeight: "700",
          }}
        >
          RETSAE Photography
        </h2>
      </div>

      {/* Contact Info */}
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          maxWidth: "90%",
          margin: "auto",
          boxShadow: "0px 6px 12px rgba(0,0,0,0.2)",
        }}
      >
        {/* Location Section */}
        <h2
          style={{
            fontSize: "clamp(20px, 4vw, 26px)",
            marginBottom: "15px",
            color: "#E1306C",
            fontWeight: "700",
            textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
          }}
        >
          📍 Location
        </h2>
        <div
          style={{
            marginBottom: "25px",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            border: "3px solid #E1306C",
            maxWidth: "100%",
            transition: "transform 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.389178988501!2d77.36828947402404!3d8.589160496306962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04121f345bcf07%3A0xb5f6f8e674e41a5e!2sManjolai%20Hills%2C%20Tamil%20Nadu%20627002!5e0!3m2!1sen!2sin!4v1725611784311!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: "0", borderRadius: "15px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <p
            style={{
              fontSize: "18px",
              marginTop: "12px",
              color: "#E1306C",
              fontWeight: "600",
              background: "linear-gradient(90deg, #ffe0e6, #ffc0cb)",
              padding: "8px 12px",
              borderRadius: "12px",
              maxWidth: "fit-content",
              margin: "12px auto 0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            Manjolai Hills, Tamil Nadu, India
          </p>
        </div>

        {/* Contact Section */}
        <h2
          style={{
            fontSize: "clamp(20px, 4vw, 26px)",
            marginBottom: "15px",
            color: "#E1306C",
          }}
        >
          ☎️ Contact
        </h2>
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>
          Phone: +91 9442526501
        </p>
        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Email: info@retsae.com
        </p>

        {/* Address Section */}
        <h2
          style={{
            fontSize: "clamp(20px, 4vw, 26px)",
            marginBottom: "15px",
            color: "#E1306C",
          }}
        >
          🏠 Address
        </h2>
        <p style={{ fontSize: "18px" }}>Manjolai Hills, Tamil Nadu, India</p>
      </div>
    </div>
  );
}
