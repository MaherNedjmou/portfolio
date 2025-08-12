import { useState, useRef, useEffect } from 'react';
import { EyeIcon } from 'lucide-react';
import '../styles/projects.css';
import maher_hero from '../assets/maher_hero.jpg';
import maher_logo from '../assets/logo.png';
import download from '../assets/download.jfif';
import ProjectModal from './ProjectModal';

// Define the Project interface
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  images: string[];
  tags: string[];
  technologies: {
    name: string;
    icon: string;
  }[];
}

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [visibleProjects, setVisibleProjects] = useState<Set<number>>(new Set());
  const [headerVisible, setHeaderVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = (projectId: number) => {
    setHoveredProject(projectId);
  };

  const handleMouseLeave = () => {
    setHoveredProject(null);
  };

  const handleClick = (projectId: number) => {
    const project = projects.find(p => p.id === projectId);
    setSelectedProject(project || null);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const projects: Project[] = [
    {
      id: 1,
      title: "Dating Mobile App Design",
      description: "A modern and intuitive dating app interface designed to connect people through meaningful interactions. Features include profile browsing, matching system, and real-time messaging.",
      image: maher_hero,
      images: [
        maher_hero,
        maher_logo,
        download,
        maher_logo,
      ],
      tags: ["UI/UX", "Mobile", "Dating"],
      technologies: [
        { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
        { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
        { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" }
      ]
    },
    {
      id: 2,
      title: "E-Commerce Mobile App Design",
      description: "Complete e-commerce solution with seamless shopping experience. Includes product catalog, shopping cart, secure payment integration, and order tracking functionality.",
      image: maher_hero,
      images: [
        maher_hero,
        maher_hero,
        maher_hero,
        maher_hero
      ],
      tags: ["E-commerce", "Mobile", "Shopping"],
      technologies: [
        { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
        { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" }
      ]
    },
    {
      id: 3,
      title: "Fitness Mobile App Design",
      description: "Comprehensive fitness tracking application with workout plans, progress monitoring, and social features. Designed to motivate users in their fitness journey.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400",
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      tags: ["Fitness", "Health", "Mobile"],
      technologies: [
        { name: "Swift", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg" },
        { name: "Kotlin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" },
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
        { name: "Adobe XD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/xd/xd-original.svg" }
      ]
    },
    {
      id: 4,
      title: "Branding & Mobile App Design",
      description: "Complete brand identity and mobile app design package. From logo creation to full app interface, ensuring consistent brand experience across all touchpoints.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400",
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      tags: ["Branding", "Mobile", "Identity"],
      technologies: [
        { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
        { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-original.svg" }
      ]
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            
            // Check if it's the header
            if (target.classList.contains('section-header')) {
              setHeaderVisible(true);
              return;
            }

            // Check if it's a project
            const projectIndex = parseInt(target.getAttribute('data-project-index') || '0');
            const projectId = projects[projectIndex]?.id;
            
            if (projectId) {
              setVisibleProjects(prev => new Set([...prev, projectId]));
            }
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    // Observe header
    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    // Observe each project
    projectRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="projects-section">
        <div className="container">
          {/* Section Header */}
          <div 
            ref={headerRef}
            className={`section-header ${headerVisible ? 'header-animate' : ''}`}
          >
            <h2 className="section-title">
              My <span className="highlight">Projects</span>
            </h2>
            <p className="section-description">
              Explore my latest work showcasing innovative designs and user-centered solutions
            </p>
          </div>

          {/* Projects Container */}
          <div className="projects-container">
            {projects.map((project, index) => (
              <div
                key={project.id}
                ref={(el) => {
                  projectRefs.current[index] = el;
                }}
                data-project-index={index}
                className={`project ${index % 2 === 1 ? 'project-reverse' : ''} ${
                  visibleProjects.has(project.id) ? 'project-animate' : ''
                }`}
              >
                {/* Project Image */}
                <div className="project-image-container">
                  <div className="project-image-wrapper">
                    <div className="project-image-inner"
                      onMouseEnter={() => handleMouseEnter(project.id)}
                      onMouseLeave={handleMouseLeave}
                      onClick={() => handleClick(project.id)}
                    >
                      {hoveredProject === project.id && (
                        <div className="project-hover">
                          <button className="btn-primary">
                            <EyeIcon /> View
                          </button>
                        </div>
                      )}

                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-image"
                      />

                      {/* Tags Overlay */}
                      <div className="project-tags-overlay">
                        {project.tags.map((tag, tagIndex) => (
                          <span 
                            key={tagIndex} 
                            className="tag-overlay"
                            style={{
                              transitionDelay: `${1.1 + (tagIndex * 0.1)}s`
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="project-number">
                    {String(project.id).padStart(2, '0')}
                  </div>
                </div>

                {/* Project Content */}
                <div className="project-content">
                  <span className="project-label">
                    PROJECT {String(project.id).padStart(2, '0')}
                  </span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {/* Technologies */}
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <div 
                        key={techIndex} 
                        className="tech-icon" 
                        title={tech.name}
                        style={{
                          transitionDelay: `${0.9 + (techIndex * 0.1)}s`
                        }}
                      >
                        <img 
                          src={tech.icon} 
                          alt={tech.name}
                          width="32"
                          height="32"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects Button */}
          <div className="view-all-container">
            <button className="btn-outline">View All Projects</button>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={closeModal}
      />
    </>
  );
};

export default Projects;