import React from "react";
import "./univeral.css";

export default function Home() {
  return (
    <section className="home-hero">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hello">Hi, my name is</p>
          <h1 className="name">Prince Raj</h1>
          <p className="role">Full-Stack Developer & Problem Solver</p>

          <p className="short">
            I build clean, accessible web applications using React, Node.js,
            and modern JavaScript. I love solving DSA challenges and turning
            ideas into polished products.
          </p>

          <div className="hero-ctas">
            <a href="/Prince_Raj_Resume.pdf" className="btn primary" download>Download Resume</a>

            <a
              href="#projects"
              className="btn ghost"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("projects");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                } else {
                  // fallback: jump to root + hash (useful on deployed site)
                  window.location.href = "/#projects";
                }
              }}
            >
              See Projects
            </a>

          </div>

          <div className="social-links">
            <a href="https://github.com/Iamlordprince" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/prince-raj-3227a5269/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://leetcode.com/u/Princerajishere12/" target="_blank" rel="noreferrer">LeetCode</a>
            <a href="https://www.geeksforgeeks.org/user/princerajj1pc/" target="_blank" rel="noreferrer">GFG</a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/assets/princeraj.jpg" alt="Prince Raj" />

        </div>
      </div>
    </section>
  );
}
