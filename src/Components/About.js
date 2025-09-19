import React from "react";
import htmlLogo from "../Images/HTML5_Logo.png";
import cssLogo from "../Images/CSS-Logo.png";
import jsLogo from "../Images/javaScript.png";
import reactLogo from "../Images/React.png";

function About() {
  return (
    <section
      id="about"
      style={{
        height: "100vh", 
        display: "flex",
        flexDirection: "column",
        justifyContent: "center", 
        alignItems: "center", 
        padding: "50px",
        background: "#f9f9f9",
      }}
    >
      {/* Title */}
      <h2
        style={{
          fontSize: "2.5rem",
          marginBottom: "20px",
          textAlign: "center",
          color: "#333",
        }}
      >
        About Me
      </h2>

      {/* Short Story */}
      <p
        style={{
          maxWidth: "800px",
          margin: "0 auto 50px auto",
          fontSize: "1.2rem",
          color: "#555",
          lineHeight: "1.8",
          textAlign: "center",
        }}
      >
        Hi 👋, I’m <strong>Lokendra Nepali</strong>.
        I started my journey in web development with curiosity and quickly fell
        in love with building beautiful and functional websites.
        I enjoy learning new technologies and turning ideas into reality through
        clean and user-friendly designs.
      </p>

      {/* Skills Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* HTML */}
        <div style={{ textAlign: "center" }}>
          <img
            src={htmlLogo}
            alt="HTML"
            style={{ width: "80px", height: "80px" }}
          />
          <p>HTML</p>
        </div>

        {/* CSS */}
        <div style={{ textAlign: "center" }}>
          <img
            src={cssLogo}
            alt="CSS"
            style={{ width: "80px", height: "80px" }}
          />
          <p>CSS</p>
        </div>

        {/* JavaScript */}
        <div style={{ textAlign: "center" }}>
          <img
            src={jsLogo}
            alt="JavaScript"
            style={{ width: "80px", height: "80px" }}
          />
          <p>JavaScript</p>
        </div>

        {/* React */}
        <div style={{ textAlign: "center" }}>
          <img
            src={reactLogo}
            alt="React"
            style={{ width: "80px", height: "80px" }}
          />
          <p>React</p>
        </div>
      </div>
    </section>
  );
}

export default About;
