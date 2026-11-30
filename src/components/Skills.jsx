import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Technical skills</h2>
      <div className="grid">
        {skills.map(s => (
          <div className="card" key={s.group}>
            <h3>{s.group}</h3>
            <ul className="chips">
              {s.items.map(i => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
