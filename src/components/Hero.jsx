import React from 'react';
import { Briefcase, Bookmark, Code, Mail } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text-container animate-fade-in">
          <h2 className="hero-greeting">Hello, I'm</h2>
          <h1 className="hero-name">Deepanandham P</h1>
          <h3 className="hero-role">Computer Science Engineering Student</h3>
          
          <p className="hero-description delay-100">
            Passionate about software development and machine learning. 
            I build real-time web applications and AI-based solutions.
          </p>
          
          <div className="hero-buttons delay-200">
            <a href="#projects" className="btn btn-primary">
              View Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials delay-300">
            <a href="https://www.linkedin.com/in/deepanandham-p-a6239534a/" target="_blank" rel="noopener noreferrer" className="hero-social-icon" aria-label="LinkedIn">
              <Briefcase size={24} />
            </a>
            <a href="https://github.com/DEEPANAND-02" target="_blank" rel="noopener noreferrer" className="hero-social-icon" aria-label="GitHub">
              <Bookmark size={24} />
            </a>
            <a href="#" className="hero-social-icon" aria-label="LeetCode">
              <Code size={24} />
            </a>
            <a href="mailto:deepanandham082@gmail.com" className="hero-social-icon" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
