import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Me</h3>
            <p>
              I'm a passionate full-stack developer dedicated to creating exceptional 
              digital experiences through clean code and innovative solutions.
            </p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Follow Me</h3>
            <div className="social-icons">
              <a href="https://github.com/bindu52" className="social-icon">GitHub</a>
              <a href="https://www.linkedin.com/in/poola-bindusree-700281243/" className="social-icon">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Poola Bindusree. All rights reserved.</p>
          <p>Designed & Built with ❤️ using React</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;