import { profile } from "../data.js";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <p className="eyebrow">{profile.title}</p>
      <h1>{profile.name}</h1>
      <p className="lead">{profile.summary}</p>
      <div className="actions">
        <a className="btn" href="#projects">See my projects</a>
        <a className="btn-outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn-outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}
