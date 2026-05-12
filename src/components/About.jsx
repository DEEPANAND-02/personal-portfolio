import React from 'react';
import { BookOpen, Award } from 'lucide-react';
import './SectionStyles.css';

const About = () => {
  return (
    <section id="about" className="container section">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text card glass delay-100">
          <p>
            I am a Computer Science Engineering student with a strong passion for software development and machine learning. 
            I thrive on building real-time web applications and AI-based solutions that can make a meaningful impact.
          </p>
          <p>
            Constantly eager to learn new technologies, I enjoy the challenge of solving complex real-world problems. 
            My journey in tech involves exploring the intersection of responsive front-end design and powerful backend logic.
          </p>
        </div>

        <div className="about-stats delay-200">
          <div className="stat-card card">
            <BookOpen className="stat-icon" size={32} />
            <h3>Education</h3>
            <p className="stat-highlight">B.E CSE</p>
            <p>KPR Institute of Engineering and Technology</p>
            <p className="stat-subtext">2023–2027 • CGPA: 7.5</p>
          </div>
          
          <div className="stat-card card">
            <Award className="stat-icon" size={32} />
            <h3>Experience</h3>
            <p className="stat-highlight">Web Dev Intern</p>
            <p>Crapper Soft</p>
            <p className="stat-subtext">Jan 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
