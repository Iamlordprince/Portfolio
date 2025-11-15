import React from 'react'
import "./univeral.css";

export default function Project() {
 const projects = [
  // keep your projects list (same as before) — truncated here for brevity
  {
    title: "NewsApp",
    description: "A real-time news application built with React and external news APIs. Implemented category filters and search.",
    github: "https://github.com/Iamlordprince/NewsApp",
    live: ""
  },
  {
    title: "moviE_site",
    description: "Movie browser using TMDB API — implemented search, details page and responsive grid.",
    github: "https://github.com/Iamlordprince/moviE_site",
    live: "https://lordprincemovie.netlify.app/"
  },
  // ... keep the rest
];

 return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        <h2 className="projects-title">Featured Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={index}>
              <div className="project-thumb">
                {/* optional: add screenshot images with naming convention */}
                <img src={`/assets/projects/${project.title.replace(/\s+/g,'_')}.png`} alt={`${project.title} screenshot`} onError={(e)=>{e.target.style.display='none'}} />
              </div>

              <div className="project-body">
                <h3>{project.title}</h3>
                <p className="proj-desc">{project.description || "No description yet."}</p>

                <div className="project-links">
                  {project.live && <a href={project.live} className="pill" target="_blank" rel="noreferrer">Live Demo</a>}
                  <a href={project.github} className="pill ghost" target="_blank" rel="noreferrer">GitHub</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
