import { useState, useRef, useEffect } from 'react';
import { EyeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/projects.css';
import ProjectModal from './ProjectModal';
import { projectsData, type Project } from '../data/projects';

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

  const projects: Project[] = projectsData.slice(0, 4);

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
              My Projects
            </h2>
            <p className="section-description">
              Here are some of the projects I've worked on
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
            <Link to="/projects" className="btn-outline">Other Projects</Link>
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