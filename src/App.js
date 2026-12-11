import React, { useState } from 'react';
import './App.css';

function App() {
  const [copied, setCopied] = useState(false);
  const email = 'ajaynvijayan2004@gmail.com';
  const gmailComposeUrl = [
    'https://',
    'mail',
    '.',
    'google',
    '.com/mail/?view=cm&fs=1&to=',
    email,
    '&su=Portfolio%20Inquiry',
  ].join('');



  const projects = [
    {
      title: 'House Price Prediction Model',
      category: 'AI / Machine Learning',
      description:
        'A machine learning regression model built to predict residential property market values using one-hot encoding, feature alignment, and Random Forest regression.',
      tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy'],
      github: 'https://github.com',
      demo: '',
    },
    {
      title: 'SparkConnect Social App',
      category: 'Full-Stack Web',
      description:
        'A responsive social discovery web application featuring stateful connection requests (accept/decline/disconnect), role-based views, and localStorage persistence.',
      tech: ['React.js', 'JavaScript', 'CSS3', 'localStorage'],
      github: 'https://github.com',
      demo: '',
    },
    {
      title: 'ZyncChat (Real-Time Messaging App)',
      category: 'Full-Stack Web',
      description:
        'A real-time web-based messaging application supporting secure one-to-one and group communication, read receipts, online/offline status, message editing/deletion, and theme customization.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      github: 'https://github.com',
      demo: '',
    },
    {
      title: 'Student Attendance Tracker',
      category: 'Web & Database System',
      description:
        'A digital attendance-tracking web application designed to transition classroom management from paper-based records to a centralized database with statistical analytics for lecturers.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Database'],
      github: 'https://github.com',
      demo: '',
    },
    {
      title: 'Terminal AI Study Buddy',
      category: 'AI / CLI Tool',
      description:
        'A terminal-based AI assistant that helps students break down topics, generate quizzes, build study schedules, and save flashcards.',
      tech: ['Python', 'Google Gemini API', 'CLI'],
      github: 'https://github.com',
      demo: '',
    },
    {
      title: 'Graph Colorings & Chromatic Polynomials',
      category: 'Mathematics & Theory',
      description:
        'Analytical study and presentation explaining vertex and edge coloring in graph theory, chromatic polynomials, and real-world scheduling/network applications.',
      tech: ['Graph Theory', 'Discrete Mathematics'],
      github: 'https://github.com',
      demo: '',
    },
  ];

  const skillGroups = [
    {
      category: 'Programming Languages',
      items: ['Python', 'C', 'Java', 'JavaScript'],
    },
    {
      category: 'Full Stack & Web',
      items: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
    },
    {
      category: 'AI / ML & Tools',
      items: ['Scikit-Learn', 'Pandas', 'NumPy', 'Google Gemini API', 'Git', 'GitHub'],
    },
  ];

  const experienceList = [
    {
      role: 'AI & Machine Learning Training (with Project)',
      organization: 'Think Vyne',
      date: '2026',
      details:
        'Completed practical training in Artificial Intelligence and Machine Learning, developing and evaluating an end-to-end applied ML project.',
    },
    {
      role: 'MERN Stack Training (with Project)',
      organization: 'Zero Pixels',
      date: 'Training',
      details:
        'Completed full-stack web development training covering MongoDB, Express.js, React.js, and Node.js with hands-on application building.',
    },
  ];

  const educationList = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Muthoot Institute of Technology & Science (MITS), Puthencruz',
      period: 'Expected 2027',
      grade: 'Pursuing',
    },
    {
      degree: 'B.Sc. in Mathematics',
      institution: "St. Peter's College, Kolenchery",
      period: '2025',
      grade: 'CGPA: 8.21',
    },
    {
      degree: 'Higher Secondary (Plus Two)',
      institution: 'MKM HSS, Piravom',
      period: '2022',
      grade: '94.42%',
    },
    {
      degree: 'SSLC (Class X)',
      institution: 'MKM HSS, Piravom',
      period: '2020',
      grade: 'A+',
    },
  ];

  const certifications = [
    'NPTEL Elite Silver Certificate — The Joy of Computing using Python',
    'NPTEL Elite Silver Certificate — Internet of Things (IoT)',
    'Programming with Python (Add-on Course) — MathLab Cochin (Grade: A, Apr 2024)',
    'Active NSS Volunteer — College Community Service',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#top" className="nav-brand">
          Ajay<span className="accent">.dev</span>
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="top" className="hero">
        <p className="hero-badge">Open to Software & Full-Stack Internships</p>
        <h1>
          Hi, I’m <span className="accent">Ajay N Vijayan</span>.
        </h1>
        <p className="hero-subtitle">
          MCA student with a B.Sc. in Mathematics and hands-on training in MERN Stack
          and AI/ML. Passionate about building full-stack web applications and practical
          software solutions.
        </p>
               <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a
            href={`${process.env.PUBLIC_URL}/Ajay_N_Vijayan_Resume.pdf`}
            download="Ajay_N_Vijayan_Resume.pdf"
            className="btn btn-secondary"
          >
            Download Resume ↓
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            LinkedIn
          </a>
          <a
            href="https://www.hackerrank.com/profile/ajaynvijayan2004"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            HackerRank
          </a>
          <div className="hero-image-wrapper">
            <img
              src={`${process.env.PUBLIC_URL}/profile.jpg`}
              alt="Ajay N Vijayan"
              className="hero-avatar"
            />
          </div>
        </div>
      </header>

      <main>
        {/* Featured Projects */}
        <section id="projects" className="section">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article key={index} className="project-card">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="tech-tags">
                  {project.tech.map((item, i) => (
                    <span key={i} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-btn"
                  >
                    Source Code ↗
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-btn"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="section">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div key={index} className="skill-card">
                <h3>{group.category}</h3>
                <div className="tech-tags">
                  {group.items.map((skill, i) => (
                    <span key={i} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Training & Project Experience */}
        <section id="experience" className="section">
          <h2 className="section-title">Training & Experience</h2>
          <div className="timeline">
            {experienceList.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-header">
                  <h3>{exp.role}</h3>
                  <span className="timeline-date">{exp.date}</span>
                </div>
                <p className="timeline-org">{exp.organization}</p>
                <p>{exp.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="section">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            {educationList.map((edu, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-header">
                  <h3>{edu.degree}</h3>
                  <span className="timeline-date">{edu.period}</span>
                </div>
                <p className="timeline-org">
                  {edu.institution} • <span className="accent">{edu.grade}</span>
                </p>
              </div>
            ))}
          </div>

          <h3 className="section-title" style={{ fontSize: '1.35rem', marginTop: '2.5rem' }}>
            Certifications & Activities
          </h3>
          <div className="skill-card">
            <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)' }}>
              {certifications.map((cert, index) => (
                <li key={index} style={{ marginBottom: '0.5rem' }}>
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <h2 className="section-title">Get In Touch</h2>
          <p>
            Based in Piravom, Kerala. Feel free to reach out for software development
            internships, collaborations, or project discussions.
          </p>
          <div className="hero-actions">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Send Email ↗
            </a>
            <button onClick={handleCopyEmail} className="btn btn-secondary">
              {copied ? 'Email Copied!' : `Copy ${email}`}
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Ajay N Vijayan. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
