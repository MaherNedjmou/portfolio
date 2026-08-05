import "../styles/skills.css";
import { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const skills_frontend = [
  { name: "HTML", class: "devicon-html5-plain colored" },
  { name: "CSS", class: "devicon-css3-plain colored" },
  { name: "JavaScript", class: "devicon-javascript-plain colored" },
  { name: "TypeScript", class: "devicon-typescript-plain colored" },
  { name: "React", class: "devicon-react-original colored" },
  { name: "Next.js", class: "devicon-nextjs-line colored" },
  { name: "Tailwind CSS", class: "devicon-tailwindcss-plain colored" },
];

const skills_backend = [
  { name: "Node.js", class: "devicon-nodejs-plain colored" },
  { name: "Express.js", class: "devicon-express-original colored" },
  { name: "FastAPI", class: "devicon-fastapi-plain colored" },
];

const skills_database = [
  { name: "MongoDB", class: "devicon-mongodb-plain colored" },
  { name: "PostgreSQL", class: "devicon-postgresql-plain colored" },
];

const skills_ml = [
  { name: "Python", class: "devicon-python-plain colored" },
];

const skills_tools = [
  { name: "Git", class: "devicon-git-plain colored" },
  { name: "GitHub", class: "devicon-github-original colored" },
  { name: "Docker", class: "devicon-docker-plain colored" },
];

const allSkills = [
  ...skills_frontend,
  ...skills_backend,
  ...skills_database,
  ...skills_ml,
  ...skills_tools,
];

const Skills = () => {
  const { t } = useTranslation()
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedCards, setAnimatedCards] = useState<Set<string>>(new Set());
  const [hoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
    }

    allSkills.forEach((skill, skillIndex) => {
      const timeout = setTimeout(() => {
        setAnimatedCards(prev => new Set([...prev, skill.name]));
      }, skillIndex * 100);
      return () => clearTimeout(timeout);
    });
    
    return () => {
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <section className="skills-section" ref={sectionRef}>
      <div className="skills-content">
        <div className={`skills-header ${isVisible ? 'skills-header-animate' : ''}`}>
            <h2 className="skills-heading-title">
                {t('skills.headingTitle')}
            </h2>
            <p className="skills-heading-description">
                {t('skills.headingDescription')}
            </p>
        </div>

        <div className={`skills-list${isVisible ? " skills-category-animate" : ""}`}>
          {allSkills.map((skill) => {
                  const cardKey = skill.name;
                  const isCardAnimated = animatedCards.has(cardKey);
                  
                  return (
                    <div
                      key={skill.name}
                      className={`skill-card${isCardAnimated ? " skill-card-animate" : ""}${
                        hoveredSkill === skill.name ? " skill-card-hovered" : ""
                      }`}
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
                  );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;