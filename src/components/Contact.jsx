import React from 'react';
import { Mail, Phone, Briefcase, Bookmark, Code } from 'lucide-react';
import './SectionStyles.css';

const Contact = () => {
  return (
    <section id="contact" className="container section">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container">
        
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Feel free to reach out to me for any work or suggestions below.
          </p>
          
          <div className="contact-item">
            <div className="contact-item-icon"><Phone size={20} /></div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Phone</p>
              <p>+91-9003448689</p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-item-icon"><Mail size={20} /></div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email</p>
              <p>deepanandham082@gmail.com</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://www.linkedin.com/in/deepanandham-p-a6239534a/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><Briefcase size={20} /></a>
            <a href="https://github.com/DEEPANAND-02" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub"><Bookmark size={20} /></a>
            <a href="#" className="social-link" aria-label="LeetCode"><Code size={20} /></a>
          </div>
        </div>

        <div className="contact-form-placeholder card glass">
          <h3 style={{ marginBottom: '1.5rem' }}>Send a Message</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
              type="text" 
              placeholder="Your Name" 
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} 
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} 
            />
            <textarea 
              rows="4" 
              placeholder="Your Message" 
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', resize: 'vertical' }}
            ></textarea>
            <button type="button" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>Send Message</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
