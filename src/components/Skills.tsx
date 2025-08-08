import "../styles/skills.css";
import { useRef, useEffect, useState } from "react";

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
  { name: "MySQL", class: "devicon-mysql-plain colored" },
];

const skills_ml = [
  { name: "Python", class: "devicon-python-plain colored" },
  { name: "NumPy", class: "devicon-numpy-plain colored" },
  { name: "Pandas", class: "devicon-pandas-plain colored" },
  { name: "PyTorch", class: "devicon-pytorch-plain colored" },
  { name: "TorchAudio", class: "devicon-pytorch-plain colored" },
];

const skills_tools = [
  { name: "Git", class: "devicon-git-plain colored" },
  { name: "GitHub", class: "devicon-github-original colored" },
  { name: "Figma", class: "devicon-figma-plain colored" },
  { name: "Canva", class: "devicon-canva-plain colored" },
];

const skillCategories = [
  { title: "Frontend", skills: skills_frontend},
  { title: "Backend", skills: skills_backend},
  { title: "Database", skills: skills_database},
  { title: "ML & Data", skills: skills_ml},
  { title: "Tools", skills: skills_tools},
];

const Skills = () => {
  const sectionRef = useRef(null);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);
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

    // Observer for individual categories
    const categoryObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const categoryIndex = parseInt(entry.target.getAttribute('data-category-index') || '0');
            const category = skillCategories[categoryIndex];
            
            // Animate cards in this category sequentially
            category.skills.forEach((skill, skillIndex) => {
              const cardKey = `${category.title}-${skill.name}`;
              const delay = skillIndex * 100; // 100ms delay between cards in the same category
              
              setTimeout(() => {
                setAnimatedCards(prev => new Set([...prev, cardKey]));
              }, delay);
            });
          }
        });
      },
      {
        threshold: 0.4, // Trigger when 40% of category is visible
        rootMargin: "0px 0px -100px 0px"
      }
    );
    
    // Observe the main section
    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
    }

    // Observe each category
    categoryRefs.current.forEach((ref) => {
      if (ref) {
        categoryObserver.observe(ref);
      }
    });
    
    return () => {
      sectionObserver.disconnect();
      categoryObserver.disconnect();
    };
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

        {/* Skills Categories */}
        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.title}
              ref={(el) => {categoryRefs.current[categoryIndex] = el}}
              data-category-index={categoryIndex}
              className={`skills-category${isVisible ? " skills-category-animate" : ""}`}
              style={{ 
                animationDelay: `${categoryIndex * 0.2}s`
              }}
            >
              <div className="category-header">
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill) => {
                  const cardKey = `${category.title}-${skill.name}`;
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;