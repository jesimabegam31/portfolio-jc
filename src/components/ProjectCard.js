function ProjectCard({ title, description, liveLink, githubLink }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="project-links">
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo
        </a>
      
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      
      </div>
    </div>
  );
}

export default ProjectCard;
