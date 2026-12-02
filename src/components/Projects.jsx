import React, { useRef, useState } from 'react';
import { Github, ExternalLink, Folder, Layers, Sparkles, Eye, X } from 'lucide-react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import '../styles/Projects.css';

const ProjectCard = ({ project, index, onInspect }) => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-150, 150], [8, -8]);
    const rotateY = useTransform(x, [-150, 150], [-8, 8]);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            className="project-card"
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="project-image-wrapper">
                <span className="project-category-badge">{project.category}</span>
                <div className="project-overlay">
                    <div className="overlay-links">
                        <button
                            type="button"
                            onClick={() => onInspect(project)}
                            className="overlay-link"
                            aria-label={`Inspect ${project.title}`}
                        >
                            <Eye size={20} />
                        </button>
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="overlay-link" aria-label="GitHub">
                            <Github size={20} />
                        </a>
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="overlay-link" aria-label="Live Demo">
                            <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
                <div className="project-placeholder-img">
                    {project.featured ? <Layers size={48} /> : <Folder size={48} />}
                </div>
            </div>

            <div className="project-card-content">
                <div className="project-card-header">
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-card-links-mobile">
                        <button type="button" onClick={() => onInspect(project)} aria-label="Inspect">
                            <Eye size={18} />
                        </button>
                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github size={18} />
                        </a>
                    </div>
                </div>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                    {project.tags.map(tag => (
                        <span key={tag} className="project-tag">{tag}</span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const categories = ['All', 'DahaXUI', 'Web & AI', 'Full Stack'];

    const projects = [
        {
            title: "DahaXUI Design System",
            category: "DahaXUI",
            featured: true,
            description: "Next-gen glassmorphic UI architecture, kinetic Framer Motion primitives, and Three.js WebGL components founded by Daham Prabhasara.",
            highlights: "Built for 60fps dark-mode interfaces, semantic accessibility, and AI-native web apps.",
            tags: ["React 19", "Three.js", "Framer Motion", "DahaXUI"],
            github: "https://github.com/Daham2010",
            live: "#dahaxui"
        },
        {
            title: "Neural Portfolio AI",
            category: "Web & AI",
            description: "Interactive portfolio assistant powered by Gemini API with context-aware answers, command palette navigation, and smart fallback.",
            highlights: "Integrates natural-language Q&A with instant Cmd+K spotlight actions.",
            tags: ["Gemini API", "React", "Vite", "AI UX"],
            github: "https://github.com/Daham2010",
            live: "#home"
        },
        {
            title: "Project Alpha Commerce",
            category: "Full Stack",
            description: "A full-stack e-commerce solution with real-time inventory management and payment processing integration.",
            highlights: "Designed with modular API endpoints, responsive product grids, and fast checkout.",
            tags: ["React", "Node.js", "Stripe", "MongoDB"],
            github: "https://github.com/Daham2010",
            live: "#projects"
        },
        {
            title: "TaskMaster Pro",
            category: "Full Stack",
            description: "Collaborative project management tool featuring drag-and-drop kanban boards and real-time team updates.",
            highlights: "Keyboard-first workflow with clean visual hierarchy and instant state sync.",
            tags: ["Next.js", "TypeScript", "Tailwind", "Realtime"],
            github: "https://github.com/Daham2010",
            live: "#projects"
        }
    ];

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <motion.h2
                    className="heading-md text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Featured <span className="accent-text">Projects</span>
                </motion.h2>

                <div className="project-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`project-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat === 'DahaXUI' && <Sparkles size={14} />}
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            index={index}
                            onInspect={setSelectedProject}
                        />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className="project-modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            className="project-modal"
                            initial={{ opacity: 0, scale: 0.94, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 12 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="project-modal-header">
                                <span className="project-category-badge">{selectedProject.category}</span>
                                <button
                                    type="button"
                                    className="project-modal-close"
                                    onClick={() => setSelectedProject(null)}
                                    aria-label="Close modal"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <h3 className="project-modal-title">{selectedProject.title}</h3>
                            <p className="project-modal-desc">{selectedProject.description}</p>
                            {selectedProject.highlights && (
                                <p className="project-modal-highlight">{selectedProject.highlights}</p>
                            )}
                            <div className="project-tags" style={{ marginBottom: '1.5rem' }}>
                                {selectedProject.tags.map(tag => (
                                    <span key={tag} className="project-tag">{tag}</span>
                                ))}
                            </div>
                            <div className="project-modal-actions">
                                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                    <Github size={16} /> GitHub
                                </a>
                                <a href={selectedProject.live} className="btn btn-primary" onClick={() => setSelectedProject(null)}>
                                    <ExternalLink size={16} /> View Live
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
