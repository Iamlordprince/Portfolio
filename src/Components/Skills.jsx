import React from "react";
import "./Skills.css";

const skillsData = {
  technical: [
    { name: "JavaScript", level: 85 },
    { name: "React.js", level: 80 },
    { name: "Node.js / Express", level: 72 },
    { name: "C++", level: 78 },
    { name: "Python", level: 70 },
    { name: "MongoDB / SQL", level: 68 }
  ],
  tools: [
    { name: "Git", level: 82 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 70 },
    { name: "Vite / Webpack", level: 65 }
  ],
  soft: [
    "Communication",
    "Analytical thinking",
    "Teamwork",
    "Time management"
  ]
};

export default function Skills() {
  return (
    <section className="skills-wrap" id="skills">
      <div className="skills-inner">
        <h2 className="skills-heading">Skills</h2>

        <div className="skills-grid">
          <div className="skills-card">
            <h3 className="card-title">Technical</h3>
            <p className="card-sub">Languages, frameworks and databases I use to build products.</p>

            <div className="skill-list">
              {skillsData.technical.map((s) => (
                <div className="skill-row" key={s.name}>
                  <div className="skill-meta">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-percent">{s.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-card">
            <h3 className="card-title">Tools & Platforms</h3>
            <p className="card-sub">Dev tools and platform experience I rely on daily.</p>

            <div className="skill-list">
              {skillsData.tools.map((s) => (
                <div className="skill-row" key={s.name}>
                  <div className="skill-meta">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-percent">{s.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-card wide">
            <h3 className="card-title">Soft Skills & Profiles</h3>
            <p className="card-sub">Problem solving, collaboration, and profiles I maintain.</p>

            <ul className="soft-list">
              {skillsData.soft.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="profile-links">
              <a href="https://leetcode.com/u/Princerajishere12/" target="_blank" rel="noreferrer" className="link-pill">LeetCode</a>
              <a href="https://www.geeksforgeeks.org/user/princerajj1pc/" target="_blank" rel="noreferrer" className="link-pill ghost">GeeksforGeeks</a>
              <a href="https://github.com/Iamlordprince" target="_blank" rel="noreferrer" className="link-pill ghost">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
