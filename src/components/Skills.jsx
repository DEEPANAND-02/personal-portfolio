import React from 'react';
import { Code2, Globe, Database, Wrench } from 'lucide-react';
import './SectionStyles.css';

const skillCategories = [
  {
    title: 'Programming',
    icon: <Code2 size={24} />,
    skills: ['Python', 'Java', 'C++']
  },
  {
    title: 'Web',
    icon: <Globe size={24} />,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js']
  },
  {
    title: 'Database',
    icon: <Database size={24} />,
    skills: ['SQL', 'MongoDB']
  },
  {
    title: 'Tools',
    icon: <Wrench size={24} />,
    skills: ['Git', 'GitHub']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="container section">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category card">
            <div className="skill-header">
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.title}</h3>
            </div>
            <div className="skill-tags">
              {category.skills.map((skill, sIndex) => (
                <span key={sIndex} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
