import React from "react";

function Projects() {
  return (
    <div className="project" id="project">
      <h1>My Project</h1>
      <div className="card2">
        <img src="/project.png" alt="Project" />
        <div className="tags">
          <div className="tag">HTML</div>
          <div className="tag">CSS</div>
          <div className="tag">JavaScript</div>
        </div>
        <p>
          Travelography is a dynamic travelling website designed to inspire and
          simplify travel experiences. It allows users to explore past tours
          with beautiful galleries and tour highlights. Book upcoming tours
          easily through a user-friendly booking system.
        </p>
        <div className="links">
          <a
            href="http://bareera20-collab.github.io/Web-development-"
            target="_blank"
            rel="noreferrer"
          >
            <div className="link_box"> Live Demo </div>
          </a>
          <a
            href="http://github.com/Bareera20-collab"
            target="_blank"
            rel="noreferrer"
          >
            <div className="link_box"> Github </div>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Projects;
