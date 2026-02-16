import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Poola Bindusree</h1>
        <p className="hero-subtitle">Frontend Developer</p>
        <p className="hero-description">
          Passionate about building beautiful, responsive web applications using modern technologies. Skilled in HTML, CSS, JavaScript, and React JS.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary">View My Work</button>
          <button className="btn btn-secondary">Download Resume</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
