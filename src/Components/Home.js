import React from "react";
import team2 from "../Images/me2.png.jpg";

function Home() {
  return (
    <section
      id="home"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh", 
        padding: "50px",
        gap: "80px",
        flexWrap: "wrap",
        flexDirection: "row-reverse", 
      }}
    >
      {/* Image */}
      <div style={{ flex: "1 1 300px", textAlign: "center" }}>
        <img
          src={team2}
          alt="My profile"
          style={{
            borderRadius: "50%",
            height: "300px",
            width: "300px",
            objectFit: "cover",
            maxWidth: "100%",
          }}
        />
      </div>

      {/* Text */}
      <div
        style={{
          flex: "1 1 300px",
          textAlign: "left",
          maxWidth: "500px",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "15px" }}>
          Hi, I am <span style={{ color: "#007acc" }}>Lokendra Nepali</span>
        </h1>
        <p style={{ fontSize: "1.4rem", marginBottom: "10px" }}>
          A passionate <strong> Web Developer 🚀</strong>
        </p>
        <p style={{ color: "#555", lineHeight: "1.6" }}>
          I love building clean and user-friendly websites using modern web
          technologies. My focus is on creating responsive, accessible, and
          visually appealing designs that provide great user experiences.
        </p>
      </div>
    </section>
  );
}

export default Home;
