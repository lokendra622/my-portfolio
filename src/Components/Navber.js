import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        background: "#333",
        padding: "15px 20px",
        display: "flex",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        flexWrap: "wrap", // small screen wrap
        zIndex: 1000, // navbar always on top
      }}
    >
      {/* Left Side Logo / Name */}
      <div>
        <h2
          style={{
            color: "white",
            margin: 0,
            fontFamily: "Poppins, Arial, sans-serif",
            fontWeight: "800",
            letterSpacing: "2px",
          }}
        >
          LOKENDRA
        </h2>
      </div>

      {/* Right Side Menu */}
      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "40px",
          margin: 0,
          padding: 0,
          marginLeft: "auto",
          paddingRight: "150px",
          flexWrap: "wrap", 
          fontSize: "5px"
        }}
      >
        {["Home", "About", "Projects", "Contact"].map((item, index) => (
          <li key={index}>
            <a
              href={`#${item.toLowerCase()}`}
              style={{
                color: "white",
                textDecoration: "none",
                transition: "all 0.3s ease",
                paddingBottom: "0.5rem",
                borderBottom: "3px solid transparent",
                fontSize: "1rem",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "yellow";
                e.target.style.borderBottom = "3px solid yellow";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "white";
                e.target.style.borderBottom = "3px solid transparent";
              }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
