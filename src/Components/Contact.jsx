import React from 'react'
import "./univeral.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-card">
          <h2>Let's talk</h2>
          <p>I'm open to work and collaboration. Reach me on LinkedIn or send an email.</p>

          <div className="contact-actions">
            <a className="btn primary" href="mailto:your-email@example.com">Email Me</a>
            <a className="btn ghost" href="https://www.linkedin.com/in/prince-raj-3227a5269/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="contact-info">
          <p><strong>Email</strong><br/>princerajishere1@gmail.com</p>
          <p><strong>Location</strong><br/> India</p>
        </div>
      </div>
    </section>
  )
}

export default Contact
