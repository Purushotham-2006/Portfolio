import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* LEFT SIDE IMAGE */}
        <div className="about-image">
          <img src={profile} alt="Purushotham" />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="about-content">
          <h2>About Me</h2>

          <p className="about-text">
            I'm <span>Purushotham</span>, a passionate
            <span> B.Tech Artificial Intelligence student </span>
            and <span>MERN Stack Developer</span>.
          </p>

          <p className="about-text2">
            I enjoy building futuristic web applications,
            AI-powered projects, and premium user experiences.
            I love combining creativity with technology to
            create impactful digital products.
          </p>

          {/* DOWNLOAD RESUME BUTTON */}
          <a
            href={resume}
            download="Purushotham_Resume.pdf"
            className="resume-link"
          >
            <button className="resume-btn">
              Download Resume
            </button>
          </a>

        </div>
      </div>
    </section>
  );
}