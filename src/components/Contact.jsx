import contactBg from "../assets/contact-bg.png";

import {
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <h1 className="contact-title">
        Contact Me
      </h1>

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div
          className="contact-info"
          style={{
            backgroundImage: `url(${contactBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            borderRadius: "35px",
            padding: "60px",
            minHeight: "500px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",

            border: "1px solid rgba(255,255,255,.08)",
            boxShadow:
              "0 0 40px rgba(0,255,255,.08)",
          }}
        >
          <h2
            style={{
              fontSize: "3.5rem",
              marginBottom: "20px",
              color: "#dffcff",
              textShadow:
                "0 0 20px rgba(0,255,255,.25)",
            }}
          >
            Let's Connect 🚀
          </h2>

          <p
            style={{
              lineHeight: "2",
              color: "#d1d5db",
              marginBottom: "35px",
              maxWidth: "600px",
              fontSize: "1.05rem",
              textShadow:
                "0 0 10px rgba(0,0,0,.6)",
            }}
          >
            I’m open to internships,
            collaborations, MERN Stack
            development, and Artificial
            Intelligence opportunities.
          </p>

          {/* EMAIL */}
          <div className="contact-item">
            <MdEmail />
            <span>
              Chpurush5@gmail.com
            </span>
          </div>

          {/* PHONE */}
          <div className="contact-item">
            <FaPhoneAlt />
            <span>
              +91 79972 75705
            </span>
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-icons">

            <a
              href="https://github.com/Purushotham-2006"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/challa-purushotham-632085377"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-form-card">
          <form>
            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              placeholder="Your Message"
              rows="6"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}