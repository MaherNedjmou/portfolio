import { useState } from 'react';
import { EyeIcon } from 'lucide-react';
import '../styles/projects.css';
import maher_hero from '../assets/maher_hero.jpg';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const handleMouseEnter = (projectId: number) => {
    setHoveredProject(projectId);
  };

  const handleMouseLeave = () => {
    setHoveredProject(null);
  };

  const projects = [
    {
      id: 1,
      title: "Dating Mobile App Design",
      description: "A modern and intuitive dating app interface designed to connect people through meaningful interactions. Features include profile browsing, matching system, and real-time messaging.",
      image: maher_hero,
      tags: ["UI/UX", "Mobile", "Dating"]
    },
    {
      id: 2,
      title: "E-Commerce Mobile App Design",
      description: "Complete e-commerce solution with seamless shopping experience. Includes product catalog, shopping cart, secure payment integration, and order tracking functionality.",
      image: maher_hero,
      tags: ["E-commerce", "Mobile", "Shopping"]
    },
    {
      id: 3,
      title: "Fitness Mobile App Design",
      description: "Comprehensive fitness tracking application with workout plans, progress monitoring, and social features. Designed to motivate users in their fitness journey.",
      image: "/api/placeholder/600/400",
      tags: ["Fitness", "Health", "Mobile"]
    },
    {
      id: 4,
      title: "Branding & Mobile App Design",
      description: "Complete brand identity and mobile app design package. From logo creation to full app interface, ensuring consistent brand experience across all touchpoints.",
      image: "/api/placeholder/600/400",
      tags: ["Branding", "Mobile", "Identity"]
    }
  ];

  return (
    <section className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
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
              className={`project ${index % 2 === 1 ? 'project-reverse' : ''}`}
            >
              {/* Project Image */}
              <div className="project-image-container">
                <div className="project-image-wrapper">
                  <div className="project-image-inner"
                    onMouseEnter={() => handleMouseEnter(project.id)}
                    onMouseLeave={handleMouseLeave}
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

                {/* Tags */}
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">
                      {tag}
                    </span>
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
  );
};

export default Projects;