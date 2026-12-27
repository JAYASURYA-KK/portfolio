import React from 'react';
import './HeroSection.css';
import profileImage from '../assets/profile.jpg';

const HeroSection = ({ onOpenResume }) => {
  return (
    <section id="home" className="section hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h2 className="greeting">Hi, I'm</h2>
          <h1 className="name">Jayasurya K</h1>
          <h3 className="title">Aspiring AI & Full Stack Developer | Data Enthusiast</h3>
          
          <p className="objective">
            Motivated Computer Science undergraduate passionate about Artificial Intelligence and Full Stack Development. 
            Skilled in building innovative software solutions and solving real-world problems. Eager to learn new 
            technologies and contribute to impactful projects.
          </p>

          <div className="cta-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <button onClick={onOpenResume} className="btn btn-secondary">Resume</button>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>

          <div className="social-links">
            <a href="mailto:jayasurya272007@gmail.com" className="social-icon" title="Email">
              <img src="/icons/gmail-svgrepo-com.svg" alt="Gmail" width="32" height="32" />
            </a>
            <a href="https://github.com/JAYASURYA-KK" target="_blank" rel="noreferrer" className="social-icon" title="GitHub">
              <img src="/icons/github.svg" alt="GitHub" width="32" height="32" />
            </a>
            <a href="https://www.linkedin.com/in/jayasurya272007/" target="_blank" rel="noreferrer" className="social-icon" title="LinkedIn">
              <img src="/icons/linkedin.svg" alt="LinkedIn" width="32" height="32" />
            </a>
            <a href="https://leetcode.com/u/jaya_surya_2007" target="_blank" rel="noreferrer" className="social-icon" title="LeetCode">
              <img src="/icons/leetcode.svg" alt="LeetCode" width="32" height="32" />
            </a>
            <a href="https://www.youtube.com/@JAYASURYA-KK" target="_blank" rel="noreferrer" className="social-icon" title="YouTube">
              <img src="/icons/youtube.svg" alt="YouTube" width="32" height="32" />
            </a>
          </div>
        </div>
        <div className="hero-image-container">
          <img src={profileImage} alt="Jayasurya K" className="profile-img" width="350" height="350" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
