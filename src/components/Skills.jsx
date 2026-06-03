import React from "react";

// skills can be passed as either an array or an object of groups
export default function Skills({ skills = null }) {
  const grouped =
    skills && !Array.isArray(skills)
      ? skills
      : {
          Frontend:
            skills && skills.length
              ? skills
              : ["HTML", "CSS", "JavaScript", "React"],
          Tools: ["Git", "Vite", "ESLint"],
        };

  return (
    <section id="skills" className="section skills container">
      <h2>Kỹ năng</h2>
      <div className="skills-groups">
        {Object.entries(grouped).map(([group, items]) => (
          <div className="skill-group" key={group}>
            <h3 className="skill-group-title">{group}</h3>
            <ul className="skills-grid">
              {items.map((s) => (
                <li key={s} className="skill-item">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
