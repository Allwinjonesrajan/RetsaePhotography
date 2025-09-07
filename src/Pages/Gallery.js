import React from "react";
import "./Gallery.css";
import video1 from '../Assets/videos/video1.mp4'
import video2 from '../Assets/videos/video2.mp4'
import video3 from '../Assets/videos/video3.mp4'
import video4 from '../Assets/videos/video4.mp4'

export default function Gallery() {
  const galleryImages = [
    "https://images.pexels.com/photos/3739003/pexels-photo-3739003.jpeg",
    "https://images.pexels.com/photos/32496991/pexels-photo-32496991.jpeg",
    "https://images.pexels.com/photos/2871648/pexels-photo-2871648.jpeg",
    "https://images.pexels.com/photos/16814609/pexels-photo-16814609.jpeg",
    "https://images.pexels.com/photos/16968333/pexels-photo-16968333.jpeg",
    "https://images.pexels.com/photos/16968327/pexels-photo-16968327.jpeg",
    "https://images.pexels.com/photos/16814680/pexels-photo-16814680.jpeg",
    "https://images.pexels.com/photos/16968335/pexels-photo-16968335.jpeg",
  ];

  const videoLinks = [
  video1,
  video2,
  video3,
  video4,
];


  const shapeStyles = [
    { borderRadius: "50%" },
    { clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" },
    { borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" },
    { borderRadius: "20px" },
    { clipPath: "polygon(0 0, 100% 10%, 90% 100%, 0 90%)" },
    { borderRadius: "0" },
    { clipPath: "circle(50% at 50% 50%)" },
    { clipPath: "polygon(25% 0%, 100% 25%, 75% 100%, 0% 75%)" },
  ];

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "auto",
        marginTop: "90px",
        padding: "0 16px",
        boxSizing: "border-box",
      }}
    >
      {/* Images */}
      <h2 style={{ textAlign: "center", fontSize: "28px", marginBottom: "30px" }}>
        🖼️ Photo Gallery
      </h2>
      <div style={{ marginTop: "20px" }}>
        {galleryImages.map((src, index) => {
          const isTwoImageRow = index % 3 !== 2;
          if (isTwoImageRow && index % 3 === 0) {
            return (
              <div
                key={index}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginBottom: "20px",
                }}
              >
                {[galleryImages[index], galleryImages[index + 1]].map((img, subIndex) => (
                  <img
                    key={subIndex}
                    src={img}
                    alt={`gallery-${index + subIndex}`}
                    style={{
                      width: "100%",
                      height: "350px",
                      objectFit: "cover",
                      boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                      ...shapeStyles[index + subIndex],
                    }}
                  />
                ))}
              </div>
            );
          }
          if (index % 3 === 2) {
            return (
              <div key={index} style={{ marginBottom: "20px" }}>
                <img
                  src={src}
                  alt={`gallery-${index}`}
                  style={{
                    width: "100%",
                    height: "400px",
                    objectFit: "cover",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                    ...shapeStyles[index],
                  }}
                />
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Videos */}
      <div style={{ marginTop: "80px", textAlign: "center" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "30px", fontWeight: "700" }}>
          🎬 Wedding Highlights
        </h2>
        <div className="video-grid">
          {videoLinks.map((src, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                padding: "12px",
                borderRadius: "16px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
              }}
            >
              <video
                controls
                style={{
                  width: "100%",
                  height: "280px",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              >
                <source src={src} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
