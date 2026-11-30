import { projects } from "../data.js";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map(p => (
          <article className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p className="meta">{p.tech} · {p.year}</p>
            <p>{p.text}</p>
            {p.link && <a href={p.link} target="_blank" rel="noreferrer">View on GitHub</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
