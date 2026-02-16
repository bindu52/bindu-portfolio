import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hi, I'm Poola Bindusree, a dedicated Frontend Developer with a strong foundation in HTML, CSS, JavaScript, and React JS. I enjoy creating user-friendly and visually appealing web applications.
            </p>
            <p>
              I am committed to continuous learning and staying updated with the latest web technologies. My goal is to deliver high-quality solutions that enhance user experience.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>3</h3>
              <p>Major Projects</p>
            </div>
            <div className="stat">
              <h3>2025</h3>
              <p>B.Tech Graduate</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>Dedication</p>
            </div>
          </div>
          <div className="about-education">
            <h4>Education</h4>
            <p>B.Tech, Sri Venkateswara College of Technology, 2025</p>
            <p>cgpa: 84%</p>
            <p>Intermediate, Sri Sai Chaitanya Junior College, 2021</p>
            <p>cgpa: 80.5%</p>
            <p>SSC, Z.P.High School, 2019</p>
            <p>cgpa: 9.0</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
