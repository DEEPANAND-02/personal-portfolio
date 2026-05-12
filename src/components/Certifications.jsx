import React from 'react';
import { ShieldCheck, Cloud, Terminal, CheckCircle2 } from 'lucide-react';
import './SectionStyles.css';

const certifications = [
  { name: 'Basics of Python', icon: <Terminal size={24} /> },
  { name: 'Prompt Engineering', icon: <CheckCircle2 size={24} /> },
  { name: 'Cybersecurity Fundamentals', icon: <ShieldCheck size={24} /> },
  { name: 'AWS Cloud Practitioner Essentials', icon: <Cloud size={24} /> }
];

const Certifications = () => {
  return (
    <section id="certifications" className="container section">
      <h2 className="section-title">Certifications</h2>
      <div className="certs-grid">
        {certifications.map((cert, index) => (
          <div key={index} className="cert-card card glass">
            <div className="cert-icon">{cert.icon}</div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{cert.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
