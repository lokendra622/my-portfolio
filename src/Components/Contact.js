import React, { useState } from "react";
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

function Contact() {
  // For hover effect, keep track of hovered icon
  const [hovered, setHovered] = useState("");

  const socialLinks = [
    { name: "facebook", icon: <FaFacebook />, color: "#1877f2", link: "https://facebook.com/YourFacebookID" },
    { name: "instagram", icon: <FaInstagram />, color: "#e4405f", link: "https://instagram.com/YourInstagramID" },
    { name: "tiktok", icon: <FaTiktok />, color: "#000", link: "https://www.tiktok.com/@YourTikTokID" },
    { name: "whatsapp", icon: <FaWhatsapp />, color: "#25d366", link: "https://wa.me/97798XXXXXXXX" },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "90px 50px",
        background: "#f4f4f4",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "50px",
        }}
      >
        {/* Left Side - Form with Icons Below */}
        <div style={{ flex: "1 1 350px", maxWidth: "380px" }}>
          <h2
            style={{
              fontSize: "2.2rem",
              marginBottom: "20px",
              color: "#333",
              textAlign: "left",
            }}
          >
            Get in Touch
          </h2>

          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              width: "100%",
            }}
          >
            <input
              type="text"
              placeholder="Full Name"
              required
              style={{
                padding: "10px",
                fontSize: "1rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
            <input
              type="text"
              placeholder="Address"
              required
              style={{
                padding: "10px",
                fontSize: "1rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
            <input
              type="email"
              placeholder="Email"
              required
              style={{
                padding: "10px",
                fontSize: "1rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "12px",
                fontSize: "1rem",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#007acc",
                color: "white",
                cursor: "pointer",
              }}
            >
              Send Message
            </button>
          </form>

          {/* Social Icons Below Form */}
          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <h3
              style={{
                fontSize: "1.6rem",
                marginBottom: "20px",
                color: "#333",
              }}
            >
              Follow Me
            </h3>
            <div
              style={{
                display: "flex",
                gap: "25px",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "2rem",
              }}
            >
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHovered(item.name)}
                  onMouseLeave={() => setHovered("")}
                  style={{
                    color: hovered === item.name ? item.color : "#666",
                    transform: hovered === item.name ? "scale(1.2)" : "scale(1)",
                    transition: "all 0.3s ease",
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}

export default Contact;
