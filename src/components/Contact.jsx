import { profile } from "../data.js";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <p>I am looking for an internship or entry-level role. Based in {profile.location}.</p>
      <div className="actions">
        <a className="btn" href={"mailto:" + profile.email}>Email me</a>
        <a className="btn-outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn-outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  );
}
