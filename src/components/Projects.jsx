import React from "react";

export default function Projects({ projects = [] }) {
  const list = projects.length
    ? projects
    : [
        {
          title: "Portfolio Website",
          desc: "A responsive portfolio built with React and Vite.",
          link: "#",
          repo: "#",
          tech: ["React", "Vite", "CSS"],
        },
        {
          title: "Todo App",
          desc: "Small todo app with local storage and filters.",
          link: "#",
          repo: "#",
          tech: ["JavaScript", "LocalStorage"],
        },
      ];

  return (
    <section id="projects" className="section projects container">
      <h2>Dự án</h2>
      <div className="projects-grid">
        {list.map((p) => (
          <article key={p.title} className="project-card">
            {p.image && <img src={p.image} alt={`${p.title} screenshot`} />}
            <div className="project-body">
              <h3>{p.title}</h3>
              <p className="muted">{p.desc}</p>
              <div className="tech-list">
                {p.tech?.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                {p.link && (
                  <a
                    className="btn small"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live
                  </a>
                )}
                {p.repo && (
                  <a
                    className="btn outline small"
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
