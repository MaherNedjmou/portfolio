import "../styles/skills.css";
import { useRef, useEffect, useState } from "react";

const skills = [
  { name: "JavaScript", class: "devicon-javascript-plain colored" },
  { name: "TypeScript", class: "devicon-typescript-plain colored" },
  { name: "Python", class: "devicon-python-plain colored" },
  { name: "Node.js", class: "devicon-nodejs-plain colored" },
  { name: "React.js", class: "devicon-react-original colored" },
  { name: "Vue.js", class: "devicon-vuejs-plain colored" },
  { name: "Angular", class: "devicon-angularjs-plain colored" },
  { name: "Docker", class: "devicon-docker-plain colored" },
  { name: "Git", class: "devicon-git-plain colored" },
  { name: "HTML5", class: "devicon-html5-plain colored" },
  { name: "CSS3", class: "devicon-css3-plain colored" },
  { name: "Sass", class: "devicon-sass-original colored" },
  { name: "Figma", class: "devicon-figma-plain colored" },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);


  return (
    <section className="skills-section" ref={sectionRef}>

      <div className="skills-content">
        <h2 className={`skills-title${isVisible ? " skills-title-animate" : ""}`}>
          My <span className="highlight">Skills</span>
        </h2>
        
        <div className={`skills-subtitle${isVisible ? " skills-subtitle-animate" : ""}`}>
          Languages, frameworks, and tools I use and love
        </div>

        {/* Skills Grid */}
        <div className="skills-list">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className={`skill-card${isVisible ? " skill-card-animate" : ""}${
                hoveredSkill === skill.name ? " skill-card-hovered" : ""
              }`}
              style={{ 
                transitionDelay: `${ 0.08}s`,
                animationDelay: `${ 0.08}s`
              }}
            >
              <div className="skill-card-inner">
                <div className="skill-icon-wrapper">
                  <span className="skill-icon">
                    <i 
                      className={skill.class} 
                      style={{ fontSize: "2.4rem" }} 
                      title={skill.name}
                    />
                  </span>
                  <div className="skill-glow"></div>
                </div>
                
                <span className="skill-name">{skill.name}</span>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;