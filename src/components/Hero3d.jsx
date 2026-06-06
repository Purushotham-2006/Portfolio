import { Canvas } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";

import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
} from "react-icons/si";

function OrbitIcons() {
  return (
    <>
      {/* React */}
      <Float
        speed={2}
        rotationIntensity={1}
        floatIntensity={2}
      >
        <Html position={[-2.5, 1.5, 0]}>
          <div className="orbit react">
            <SiReact
              size={55}
              color="#61DBFB"
            />
          </div>
        </Html>
      </Float>

      {/* MongoDB */}
      <Float
        speed={2.5}
        rotationIntensity={1}
        floatIntensity={2}
      >
        <Html position={[2.5, 1.5, 0]}>
          <div className="orbit mongo">
            <SiMongodb
              size={55}
              color="#00ED64"
            />
          </div>
        </Html>
      </Float>

      {/* Express */}
      <Float
        speed={2.2}
        rotationIntensity={1}
        floatIntensity={2}
      >
        <Html position={[-2.5, -1.2, 0]}>
          <div className="orbit express">
            <SiExpress
              size={55}
              color="#ffffff"
            />
          </div>
        </Html>
      </Float>

      {/* Node.js */}
      <Float
        speed={2.8}
        rotationIntensity={1}
        floatIntensity={2}
      >
        <Html position={[2.5, -1.2, 0]}>
          <div className="orbit node">
            <SiNodedotjs
              size={55}
              color="#68A063"
            />
          </div>
        </Html>
      </Float>
    </>
  );
}

export default function Hero3d() {
  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section
      className="hero-section"
      id="home"
    >
      {/* 3D Canvas */}
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 45,
        }}
      >
        {/* Ambient Light */}
        <ambientLight intensity={2.5} />

        {/* Orange Light */}
        <pointLight
          position={[5, 5, 5]}
          intensity={8}
          color="#ff7b00"
        />

        {/* Cyan Light */}
        <pointLight
          position={[-5, -5, 5]}
          intensity={4}
          color="#00ffff"
        />

        {/* Floating Icons */}
        <OrbitIcons />
      </Canvas>

      {/* Overlay Content */}
      <div className="overlay">
       <h1 className="hero-title">
           CHALLA <br />
          PURUSHOTHAM
        </h1>

        <p className="hero-subtitle">
          AI Engineer • MERN Developer • Builder
        </p>

        <div className="hero-buttons">

          {/* Projects Button */}
          <button
            className="primary-btn"
            onClick={scrollToProjects}
          >
            View Projects
          </button>

          {/* Contact Button */}
          <button
            className="secondary-btn"
            onClick={scrollToContact}
          >
            Contact Me
          </button>

        </div>
      </div>
    </section>
  );
}