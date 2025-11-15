import React from "react";
import "./univeral.css";

const Experienc = () => {
  return (
    <section className="exp-container" id="experience">
      <h2 className="exp-title">DSA & Problem Solving</h2>

      <div className="exp-card">
        <h3>DSA Journey</h3>
        <p>
          Solved 500+ problems across GeeksforGeeks and LeetCode (arrays, strings,
          trees, graphs, DP). Regular contest participant — focused on improving
          algorithmic thinking and code optimization.
        </p>
      </div>

      <div className="exp-card">
        <h3>Profiles & Links</h3>
        <ul>
          <li><strong>LeetCode:</strong> <a href="https://leetcode.com/u/Princerajishere12/" target="_blank" rel="noreferrer" className="exp-link">View</a></li>
          <li><strong>GeeksforGeeks:</strong> <a href="https://www.geeksforgeeks.org/user/princerajj1pc/" target="_blank" rel="noreferrer" className="exp-link">View</a></li>
        </ul>
      </div>

      <div className="exp-card">
        <h3>Key Strengths</h3>
        <ul>
          <li>Problem decomposition & debugging</li>
          <li>Efficient implementations and edge-case thinking</li>
          <li>Experience with recursion, greedy, DP and graph algorithms</li>
        </ul>
      </div>
    </section>
  );
};

export default Experienc;
