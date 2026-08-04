import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, EyeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import ProjectModal from '../components/ProjectModal';
import '../styles/projects.css';
import '../styles/projectsPage.css';

const ProjectsPage = () => {
  const [selectedProject, setSelectedProject] = useState<(typeof projectsData)[number] | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const featuredProjects = useMemo(() => projectsData, []);

  return (
    <>
      <section className="projects-section projects-page-section">
        <div className="container">
          <div className="projects-page-header">
            <Link to="/" className="back-link">
              <ArrowLeft size={18} />
              Back to home
            </Link>
            <div className="section-header header-animate">
              <h2 className="section-title">All Projects</h2>
              <p className="section-description">
                A curated collection of products, websites, and digital experiences I’ve built.
              </p>
            </div>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div
                  className="project-card-image"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={() => setSelectedProject(project)}
                >
                  {hoveredProject === project.id && (
                    <div className="project-hover">
                      <button className="btn-primary">
                        <EyeIcon /> View
                      </button>
                    </div>
                  )}

                  <img src={project.image} alt={project.title} />

                  <div className="project-card-number">
                    {String(project.id).padStart(2, '0')}
                  </div>

                  <div className="project-card-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="tag-overlay">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-card-content">
                  <span className="project-label">PROJECT {String(project.id).padStart(2, '0')}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <div key={techIndex} className="tech-icon" title={tech.name}>
                        <img src={tech.icon} alt={tech.name} width="32" height="32" />
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default ProjectsPage;
