function ProjectCard({ title, description, liveLink, githubLink }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>

      {liveLink && (
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn live-btn"
        >
          <i className="fa-solid fa-globe"></i>
          <span> Live Demo</span>
        </a>
      )}

      <a
        href={githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="btn github-btn"
      >
        <i className="fa-brands fa-github"></i>
        <span> View on GitHub</span>
      </a>
    </div>
  );
}

export default ProjectCard;
