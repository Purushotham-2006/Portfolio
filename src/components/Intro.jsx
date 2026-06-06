import { useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";

export default function Intro() {
  const navigate = useNavigate();

  return (
    <section className="intro-screen">

      {/* Top labels */}
      <div className="intro-top-left">
        C P
      </div>

      <div className="intro-top-right">
        PORTFOLIO 2025
      </div>

      {/* Main Content */}
      <div className="intro-content">

        <p className="welcome-text">
          WELCOME TO MY UNIVERSE
        </p>

        <h1 className="intro-name">
          CHALLA <br />
          PURUSHOTHAM
        </h1>

        {/* Typing Sentences */}
        <div className="typing-container">
          <TypeAnimation
            sequence={[
              "MERN Stack Developer 🚀",
              2000,
              "",
              500,

              "AI Solutions Builder 🤖",
              2000,
              "",
              500,

              "B.Tech AI Student 🎓",
              2000,
              "",
              500,

              "Future Full Stack Engineer 💻",
              2000,
              "",
              500,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="intro-description">
          Building intelligent full-stack
          applications with a passion for
          innovation, clean code, and
          cutting-edge AI technology.
        </p>

        {/* Explore Button */}
        <button
          className="explore-btn"
          onClick={() => navigate("/portfolio")}
        >
          EXPLORE ME
          <span>→</span>
        </button>

        {/* Bottom Stats */}
        <div className="intro-stats">

          <div>
            <h2>8.55</h2>
            <p>CGPA</p>
          </div>

          <div>
            <h2>2+</h2>
            <p>PROJECTS</p>
          </div>

          <div>
            <h2>95%</h2>
            <p>INTERMEDIATE</p>
          </div>

        </div>

        <p className="click-enter">
          CLICK TO ENTER
        </p>

      </div>
    </section>
  );
}