import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certificationList = [
    {
      title: "Microsoft Certified: Azure Administrator Associate",
      code: "AZ-104",
      issuer: "Microsoft",
      credentialId: "C3BF82B1EC474E9E",
      certNumber: "F90X46-676F5B",
      earnedDate: "December 17, 2026",
      expiryDate: "December 18, 2027",
      tags: ["Microsoft Azure", "AZ-104", "Cloud Administration", "Associate"],
      image: "/screenshots/az-104.png",
      link: "https://learn.microsoft.com/api/credentials/share/en-us/JAYASURYAK-4690/C3BF82B1EC474E9E?sharingId=D8380163976178A9"
    }
  ];

  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications</h2>
      <div className={`certifications-grid ${certificationList.length === 1 ? 'single-cert' : ''}`}>
        {certificationList.map((cert, index) => (
          <div key={index} className="glass-panel certification-card">
            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="certification-image-container"
              title="Click to verify Microsoft credential"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="certification-image"
              />
            </a>

            <div className="certification-content">
              <div className="certification-tags">
                {cert.tags.map((tag, i) => (
                  <span key={i} className="tech-tag">{tag}</span>
                ))}
              </div>

              <h3 className="certification-title">{cert.title}</h3>
              <p className="certification-issuer">Issued by <strong>{cert.issuer}</strong></p>

              <div className="certification-meta">
                <p><span>Credential ID:</span> {cert.credentialId}</p>
                <p><span>Certification Number:</span> {cert.certNumber}</p>
                <p><span>Earned:</span> {cert.earnedDate} &nbsp;|&nbsp; <span>Expires:</span> {cert.expiryDate}</p>
              </div>

              <div className="certification-links">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary certification-btn"
                >
                  Verify Credential <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
