import { education, certifications } from "../data.js";

export default function Education() {
  return (
    <section id="education" className="section">
      <h2>Education and certifications</h2>
      <div className="grid">
        <div className="card">
          <h3>{education.degree}</h3>
          <p className="meta">{education.school} · {education.years}</p>
          <p>Coursework: {education.coursework}</p>
        </div>
        <div className="card">
          <h3>Certifications</h3>
          <ul className="plain">
            {certifications.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
