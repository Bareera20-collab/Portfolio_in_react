import React from "react";

function About() {
  return (
    <div className="about" id="about">
      <div className="education">
        <div className="card">
          <div className="icon">🎓</div>
          <h2>Education</h2>
          <p>
            BS Software Engineering <br />
            Arid Agriculture University <br />
            Rawalpindi
          </p>
        </div>
      </div>

      <div className="about_me">
        <h2>About Me</h2>
        <p>
          I’m a passionate and dedicated beginner web developer currently
          studying Software Engineering at Arid University. With a strong
          interest in designing clean and user-friendly websites, I have started
          building my skills in HTML, CSS, and JavaScript. I enjoy turning
          simple ideas into fully functional and visually appealing websites.
          <br /><br />
          Apart from web development, I have a deep interest in creative
          problem-solving, communication, and teamwork. I am currently working
          on expanding my portfolio with personal and academic projects that
          reflect my skills and growth.
        </p>
      </div>
    </div>
  );
}

export default About;
