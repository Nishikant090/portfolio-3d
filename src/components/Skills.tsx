import { skillGroups } from "../data/profile";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Toolkit</p>
          <h2 className="section-title">Skills &amp; technologies</h2>
          <p className="section-lead">The stack I reach for across machine-learning and web work.</p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <Reveal key={group.label}>
              <div className="card skill-card">
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item} className="pill">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
