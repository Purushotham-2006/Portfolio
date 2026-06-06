import financeImg from "../assets/finance-project.png";
import portfolioImg from "../assets/portfolio-project.png";
import gradyxImg from "../assets/gradyx-project.png";

export default function Projects() {
  const projects = [
    {
      title: "Personalized Financial Behavior Analyzer",
      image: financeImg,
      description:
        "AI-based project that analyzes financial behavior and gives smart insights.",
    },

    {
      title: "3D MERN Portfolio Website",
      image: portfolioImg,
      description:
        "Futuristic premium portfolio website built using React, Three.js and MERN.",
    },

    {
      title: "GRADYX Project / Representation",
      image: gradyxImg,
      description:
        "Represented innovative ideas and technical solutions in collaborative projects.",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <h1 className="projects-heading">
        Projects
      </h1>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div
              className="project-image-bg"
              style={{
                backgroundImage: `url(${project.image})`,
              }}
            >
              <div className="project-overlay">

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="project-buttons">
                  <button className="project-btn">
                    View Project
                  </button>

                  <button className="project-btn-outline">
                    GitHub
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}