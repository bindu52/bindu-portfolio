import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Android Mobile App for Student Dashboard',
      description: 'Developed an app to help students manage their academic life, track progress, and access resources. Features include course enrollment, material access, and online discussions.',
      technologies: ['Android', 'Java/Kotlin'],
    },
    {
      id: 2,
      title: 'Personal Portfolio Website',
      description: 'Created a responsive portfolio website using React.js to showcase skills, projects, and contact information. Focused on clean UI design and mobile responsiveness.',
      technologies: ['React JS', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 3,
      title: 'Plantation Initiative',
      description: 'Organized and participated in a tree plantation project to promote environmental sustainability and increase green cover in the community.',
      technologies: ['Community', 'Sustainability'],
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
