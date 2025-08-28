import React from "react";

function Experience() {
  return (
    <div className="experience" id="experience">
      <h1>EXPERIENCE</h1>
      <div className="timeline">
        <div className="timeline-container left">
          <div className="content">
            <h2>Web development Internship</h2>
            <h3>Z&amp;M CONSULTANCY</h3>
            <p>MERN Internship, User Centric Design, Best Practices in SE, Project Management, Code Optimisation</p>
          </div>
          <div className="time">Aug 2025 - Sep 2025</div>
        </div>

        <div className="timeline-container right">
          <div className="time"> Jan 2025 - Jan 2026</div>
          <div className="content">
            <h2>Secretary of Publications</h2>
            <h3>Aridian Array Software Society</h3>
            <p>Content Writing, SEO, Digital Marketing, Team Work, Leadership</p>
          </div>
        </div>

        <div className="timeline-container left">
          <div className="content">
            <h2>Business Developer Internship</h2>
            <h3>Devrolin</h3>
            <p>Logic Building, Problem Solving</p>
          </div>
          <div className="time">July 2023 - Oct 2023</div>
        </div>
      </div>

      <h1>CERTIFICATIONS</h1>
      <div className="timeline">
        <div className="timeline-container left">
          <div className="content">
            <h2>MERN Stack Course</h2>
            <h3>Aridian Array</h3>
            <p>Logic building</p>
          </div>
          <div className="time2">Oct 2025</div>
        </div>

        <div className="timeline-container right">
          <div className="time2">Sep 2025</div>
          <div className="content">
            <h2>Programming Course</h2>
            <h3>LinkedIn</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
