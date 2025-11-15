import React from "react";
import "./univeral.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="about-left">
          <h2 className="about-title">About Me</h2>
          <p className="about-sub">Computer Science student • Full-Stack Developer • Problem Solver</p>

          <p className="about-text">
            I solve problems and build things on the web. I've completed 500+ DSA problems
            on GeeksforGeeks and LeetCode and built multiple React projects — from a Movie
            explorer to a News app. I'm proficient in JavaScript, C++, Python, MongoDB, and
            have hands-on experience with React and Node.js. I enjoy turning ideas into
            production-ready applications and improving user experiences.
          </p>

          <ul className="about-list">
            <li><strong>Languages:</strong> JavaScript, C++, Python</li>
            <li><strong>Frameworks:</strong> React, Node.js, Express</li>
            <li><strong>Tools:</strong> MongoDB, Git, Postman, Vite</li>
          </ul>
        </div>

        <div className="about-right">
          <div className="about-card">
            <h3>Quick Facts</h3>
            <p><strong>DSA:</strong> 500+ solved</p>
            <p><strong>Interests:</strong> Web Dev, Data Analytics, Competitive Programming</p>
            <a className="btn primary" href="https://www.geeksforgeeks.org/user/princerajj1pc/" target="_blank" rel="noreferrer">
              View GFG Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
