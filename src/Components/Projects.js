import React, { useState } from "react";

function Projects() {
  const myProjects = [
    { name: "Restaurant Website", link: "https://resturant-project-three.vercel.app/" },
    { name: "Portfolio Website (React)", link: "#" },
    { name: "E-commerce Website", link: "#" },
    { name: "Blog Platform", link: "#" },
  ];

  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");

  // Handle project click
  const handleClick = (project) => {
    if (project.link === "#") {
      setSelectedProject(project.name);
      setShowModal(true);
    }
  };

  return (
    <section
      id="projects"
      style={{ padding: "50px", background: "#f9f9f9", height: "70vh" }}
    >
      <h2
        style={{
          fontSize: "2.5rem",
          marginBottom: "150px",
          textAlign: "center",
          color: "#333",
        }}
      >
        My Projects
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {myProjects.map((project, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              width: "200px",
              textAlign: "center",
              transition: "transform 0.2s",
              cursor: "pointer",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
            onClick={() => handleClick(project)}
          >
            {project.link !== "#" ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: "none",
                  color: "#333",
                  fontWeight: "bold",
                }}
              >
                {project.name}
              </a>
            ) : (
              <p style={{ color: "#333", fontWeight: "bold" }}>
                {project.name}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              width: "300px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>{selectedProject}</h3>
            <p style={{ marginBottom: "20px", color: "#555" }}>
              🚧 Coming Soon 🚧
            </p>
            <button
              onClick={() => setShowModal(false)}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                background: "#007BFF",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
