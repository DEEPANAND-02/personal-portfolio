import React from 'react';
import { Briefcase } from 'lucide-react';
import './SectionStyles.css';

const Experience = () => {
  return (
    <section id="experience" className="container section">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-icon">
            <Briefcase size={20} />
          </div>
          <div className="timeline-content card glass">
            <span className="timeline-date">Jan 2025</span>
            <h3 className="timeline-title">Web Development Intern</h3>
            <h4 className="timeline-company">Crapper Soft</h4>
            <ul className="timeline-list">
              <li>Built responsive web pages with modern UI standards.</li>
              <li>Developed reusable React components for better maintainability.</li>
              <li>Integrated RESTful APIs to fetch and display dynamic data.</li>
              <li>Worked extensively with Node.js and MongoDB on the backend.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
