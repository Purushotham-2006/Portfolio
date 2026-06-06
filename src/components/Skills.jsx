import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiPython,
} from "react-icons/si";

export default function Skills() {
  const skills = [
    {
      icon: <SiReact color="#61DBFB" />,
      name: "React",
    },
    {
      icon: <SiNodedotjs color="#68A063" />,
      name: "Node.js",
    },
    {
      icon: <SiMongodb color="#00ED64" />,
      name: "MongoDB",
    },
    {
      icon: <SiJavascript color="#F7DF1E" />,
      name: "JavaScript",
    },
    {
      icon: <SiPython color="#3776AB" />,
      name: "Python",
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">
        My Skills
      </h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}