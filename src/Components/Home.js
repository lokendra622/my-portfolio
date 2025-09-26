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
          I am an IT student who has recently completed my coursework 🎓, passionate about <strong>Frontend & UI development 🚀</strong>
        </p>
        <p style={{ color: "#555", lineHeight: "1.6" }}>
          I have hands-on knowledge of <strong>HTML, CSS, JavaScript</strong>, and <strong>React</strong>,  
          which allows me to design and develop interactive and user-friendly UIs with ease.  
          I also have some exposure to backend tools like <strong>MongoDB, Mongoose,</strong> and <strong>Postman</strong>,  
          which helps me understand how data flows between frontend and backend.  
          I enjoy turning ideas into functional web applications and continuously learning new technologies to improve my skills.
        </p>
      </div>
    </section>
  );
}

export default Home;
