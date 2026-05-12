import React from 'react';
import { ExternalLink, Bookmark } from 'lucide-react';
import './SectionStyles.css';

const projectsData = [
  {
    title: 'MiniLink',
    description: 'A URL Shortener application built with complete analytics tracking for user engagement and link performance.',
    tags: ['React', 'Node.js', 'MongoDB', 'Analytics'],
    link: 'https://github.com/DEEPANAND-02/URL-Shortener'
  },
  {
    title: 'AirPredict',
    description: 'Machine learning based prediction tool to forecast Airbnb prices accurately based on multiple property features.',
    tags: ['Python', 'Machine Learning', 'Data Science'],
    link: 'https://github.com/DEEPANAND-02/AirPredict'
  },
  {
    title: 'Rainfall Prediction',
    description: 'An AI solution designed to predict rainfall patterns using historical data and machine learning algorithms.',
    tags: ['Python', 'Machine Learning'],
    link: '#'
  },
  {
    title: 'Habit Flow',
    description: 'A comprehensive habit tracking application built to help users maintain and monitor their daily goals.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    link: 'https://github.com/DEEPANAND-02/habit-tracker'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="container section">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card card">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-links">
              <a href={project.link} className="project-link" aria-label="View Github">
                <Bookmark size={20} />
              </a>
              <a href={project.link} className="project-link" aria-label="View Live">
                <ExternalLink size={20} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
