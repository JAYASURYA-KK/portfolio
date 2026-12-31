import React from 'react';
import './HeroSection.css';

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
            <a href="https://github.com/JAYASURYA-KK" target="_blank" rel="noreferrer" className="social-icon" title="GitHub" aria-label="GitHub">
              <svg width="32" height="32" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img">
                <g transform="translate(-84 -7399)" fill="#000000" fillRule="evenodd">
                  <path d="M94,7399 C99.523,7399 104,7403.59 104,7409.253 C104,7413.782 101.138,7417.624 97.167,7418.981 C96.66,7419.082 96.48,7418.762 96.48,7418.489 C96.48,7418.151 96.492,7417.047 96.492,7415.675 C96.492,7414.719 96.172,7414.095 95.813,7413.777 C98.04,7413.523 100.38,7412.656 100.38,7408.718 C100.38,7407.598 99.992,7406.684 99.35,7405.966 C99.454,7405.707 99.797,7404.664 99.252,7403.252 C99.252,7403.252 98.414,7402.977 96.505,7404.303 C95.706,7404.076 94.85,7403.962 94,7403.958 C93.15,7403.962 92.295,7404.076 91.497,7404.303 C89.586,7402.977 88.746,7403.252 88.746,7403.252 C88.203,7404.664 88.546,7405.707 88.649,7405.966 C88.01,7406.684 87.619,7407.598 87.619,7408.718 C87.619,7412.646 89.954,7413.526 92.175,7413.785 C91.889,7414.041 91.63,7414.493 91.54,7415.156 C90.97,7415.418 89.522,7415.871 88.63,7414.304 C88.63,7414.304 88.101,7413.319 87.097,7413.247 C87.097,7413.247 86.122,7413.234 87.029,7413.87 C87.029,7413.87 87.684,7414.185 88.139,7415.37 C88.139,7415.37 88.726,7417.2 91.508,7416.58 C91.513,7417.437 91.522,7418.245 91.522,7418.489 C91.522,7418.76 91.338,7419.077 90.839,7418.982 C86.865,7417.627 84,7413.783 84,7409.253 C84,7403.59 88.478,7399 94,7399" />
                </g>
              </svg>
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
          <img src="/profile.jpg" alt="Jayasurya K" className="profile-img" width="350" height="350" loading="eager" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
