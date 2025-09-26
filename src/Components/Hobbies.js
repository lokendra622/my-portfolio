import React from "react";

function Hobbies() {
  return (
    <section
      id="hobbies"
      style={{
        padding: "80px 50px",
        background: "#f4f4f4",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "30px", color: "black" }}>
        My Hobbies
      </h2>

      <div style={{ fontSize: "1.2rem", color: "#555", lineHeight: "1.8" }}>
        <p>🎮 I enjoy playing games like <strong>PUBG</strong> and <strong>Free Fire</strong>.</p>
        <p>📺 I love watching <strong>anime</strong> in my free time.</p>
        <p>🌿 I also love <strong>nature</strong> and spending time outdoors.</p>
      </div>
    </section>
  );
}

export default Hobbies;
