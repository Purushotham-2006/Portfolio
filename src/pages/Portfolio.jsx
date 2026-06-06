import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Hero3d from "../components/Hero3d";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Portfolio() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 1.08,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 1,
        ease: "easeInOut",
      }}
    >
      <button
  className="portal-btn"
  onClick={() => navigate("/")}
>
  <span className="portal-dot"></span>
  Return to Universe
</button>

      <Navbar />
      <Hero3d />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </motion.div>
  );
}