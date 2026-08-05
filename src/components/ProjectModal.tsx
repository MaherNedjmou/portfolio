import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/projectModal.css';

interface Project {
  id: number;
  title: string;
  images: string[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const { t } = useTranslation()
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    if (project) {
      setCurrentImageIndex((prev) => 
        (prev + 1) % project.images.length
      );
    }
  };

  const prevImage = () => {
    if (project) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? project.images.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  // Reset image index when project changes
  useEffect(() => {
    if (project) {
      setCurrentImageIndex(0);
    }
  }, [project]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          prevImage();
          break;
        case 'ArrowRight':
          e.preventDefault();
          nextImage();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const localizedTitle = project
    ? t(`projects.data.${project.id}.title`, { defaultValue: project.title })
    : ''

  if (!isOpen || !project) return null;

  return (
    <div 
      className="modal-overlay"
      onClick={onClose}
    >
      <div 
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="modal-close-btn"
          aria-label={t('contact.closeModal')}
        >
          <X size={24} />
        </button>

        {/* Image Container */}
        <div className="modal-image-container">
          <img
            src={project.images[currentImageIndex]}
            alt={`${localizedTitle} - Image ${currentImageIndex + 1}`}
            className="modal-image"
          />

          {/* Navigation Arrows */}
          {project.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="modal-nav-btn modal-nav-prev"
                aria-label={t('contact.previousImage')}
              >
                <ChevronLeft size={24} />
              </button>
              
              <button
                onClick={nextImage}
                className="modal-nav-btn modal-nav-next"
                aria-label={t('contact.nextImage')}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Image Counter */}
          {project.images.length > 1 && (
            <div className="modal-image-counter">
              {currentImageIndex + 1} / {project.images.length}
            </div>
          )}
        </div>

        {/* Image Dots Navigation */}
        {project.images.length > 1 && (
          <div className="modal-dots-container">
            <div className="modal-dots-wrapper">
              {project.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`modal-dot ${
                    index === currentImageIndex ? 'modal-dot-active' : ''
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default ProjectModal;