import React, { useState, useEffect } from 'react';
import profileImg from "./assets/Myphoto.png";
import emailjs from "@emailjs/browser";

// Typing Effect Component for Hero Subheadline
function TypingEffect() {
  const words = [
    "Full-Stack Web Developer",
    "SDE Intern",
    "Competitive Programmer",
    "AI & CSE Student"
  ];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setText(words[index].substring(0, subIndex + (reverse ? -1 : 1)));
    }, reverse ? 30 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <span style={{ minHeight: '2rem', display: 'inline-block' }}>
      {text}
      <span className="blink-cursor">|</span>
    </span>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [animateSkills, setAnimateSkills] = useState(false);

  const [formValues, setFormValues] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);

      const sections = ['home', 'education', 'experience', 'projects', 'skills', 'achievements', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          if (section === 'skills') {
            setAnimateSkills(true);
          }
          break;
        }
      }

      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
          el.classList.add('active');
          if (el.id === 'skills') {
            setAnimateSkills(true);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formValues.name.trim()) errors.name = 'Name is required';
    if (!formValues.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
      errors.email = 'Invalid email address';
    }
    if (!formValues.message.trim()) errors.message = 'Message cannot be empty';
    return errors;
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const errors = validateForm();
  if (Object.keys(errors).length > 0) {
    setFormErrors(errors);
    return;
  }

  setIsSubmitting(true);

  const templateParams = {
    name: formValues.name,
    email: formValues.email,
    message: formValues.message,
  };

  emailjs
    .send(
      "service_7sb1j8q",
      "template_xpabcb7",
      templateParams,
      "4Ws4VpPQOKJzBEAuf"
    )
    .then(() => {
      setSubmitSuccess(true);
      setFormValues({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message.");
    })
    .finally(() => {
      setIsSubmitting(false);
    });
};

   return (
    <div className="portfolio-app">
      <div id="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>
      <div className="bg-mesh"></div>

      <header className={`navbar ${mobileMenuOpen ? 'mobile-expanded' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="logo">
            <span className="text-gradient font-bold">&lt;Bhumi Verma&gt;</span>
          </a>

          <nav className="nav-menu">
            <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
            <a href="#education" className={activeSection === 'education' ? 'active' : ''}>Education</a>
            <a href="#experience" className={activeSection === 'experience' ? 'active' : ''}>Experience</a>
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
            <a href="#achievements" className={activeSection === 'achievements' ? 'active' : ''}>Achievements</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </nav>

          <button 
            className={`mobile-nav-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`mobile-nav-dropdown ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#education" onClick={() => setMobileMenuOpen(false)}>Education</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#achievements" onClick={() => setMobileMenuOpen(false)}>Achievements</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </div>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-content reveal">
          <h1>
            Hi, I'm <span className="text-gradient font-extrabold">Bhumi Verma</span>
          </h1>
          <h3 className="college-name">
          Institute of Engineering and Technology (IET), Lucknow
          </h3>

          <p className="degree">
           B.Tech in Computer Science & Engineering (Artificial Intelligence)
          </p>
          <p>
            Aspiring Software Development Engineer passionate about Full Stack Development, Artificial Intelligence, and Competitive Programming. Skilled in building scalable web applications and solving Data Structures & Algorithms problems.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#contact" className="btn btn-secondary">Let's Talk</a>
          </div>
          <div className="hero-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="mailto:vermabhumi812@gmail.com" title="Email Me">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </a>
          </div>
        </div>
          <div className="hero-graphic reveal">
          <div className="interactive-glow-box">
          <div className="grid-overlay"></div>

          <img
          src={profileImg}
          alt="Bhumi Verma"
          className="profile-photo"
          />
        </div>
      </div>
      </section>

      <section id="education" className="education-section">
        <h2 className="section-title reveal">Education</h2>
        <div className="glass-card education-card reveal">
          <div className="education-header">
            <div className="edu-icon-container">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>
            </div>
            <div className="edu-title-group">
              <h3>Institute of Engineering and Technology (IET)</h3>
              <p className="edu-location">Lucknow, Uttar Pradesh, India</p>
            </div>
            <div className="edu-period">Sep 2023 – July 2027</div>
          </div>
          <div className="education-body">
            <h4>Bachelor of Technology (B.Tech)</h4>
            <p className="edu-major">Computer Science and Engineering with Artificial Intelligence</p>
            <div className="cgpa-badge">
              <span>CGPA</span>
              <strong>7.94</strong>
            </div>
            <h5 className="coursework-title">Relevant Coursework</h5>
            <div className="coursework-tags">
              <span>Data Structures & Algorithms (DSA), </span>
              <span>Database Management Systems (DBMS), </span>
              <span>Object-Oriented Programming (OOP), </span>
              <span>Operating Systems (OS), </span>
              <span>Computer Networks</span>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="experience-section">
        <h2 className="section-title reveal">Professional Experience</h2>
        <div className="timeline">
          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-date">May 2026 – Present</div>
            <div className="glass-card timeline-content">
              <div className="exp-role-header">
                <div>
                  <h3 className="role-title">Software Development Engineer Intern</h3>
                  <h4 className="company-title text-gradient">HashedBit Innovations</h4>
                </div>
                <span className="location-badge">Lucknow, India</span>
              </div>
              <p className="experience-description">
                 During my internship at HashedBit Innovations, I gained hands-on experience in full-stack web development using React.js, Node.js, Express.js, MongoDB, and SQL. I contributed to the design, development, and enhancement of real-world web applications by implementing CRUD functionalities, integrating RESTful APIs, and building secure, responsive, and user-friendly interfaces with proper form validation. I worked with state management, dynamic data rendering, and backend integration to deliver seamless user experiences while ensuring clean, reusable, and maintainable code. Additionally, I collaborated with the development team using Git and GitHub for version control, participated in debugging, testing, and code reviews, and followed industry-standard software development practices to build scalable and high-quality applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <h2 className="section-title reveal">Featured Projects</h2>
        <div className="projects-grid">
          <div className="glass-card project-card reveal">
            <div className="project-header">
              <a
                href="https://github.com/123bhumi-web/SMS"
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
                title="View Source Code"
>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
</a>
            </div>
            <div className="project-details">
              <h3>Subscription Management System</h3>
              <p className="project-date">May 2026</p>
              <p className="project-description">
                A full-stack subscription platform allowing users to monitor, renew, and manage service memberships. Includes custom analytics charts for cost forecasting.
              </p>
              <ul className="project-keypoints">
                <li>Complete database CRUD operations for subscriptions.</li>
                <li>Analytical dashboard rendering monthly costs and days left.</li>
              </ul>
              <div className="project-tech-tags">
                <span>React.js</span><span>Node.js</span><span>Express.js</span><span>MySQL</span>
              </div>
            </div>
          </div>
          <div className="glass-card project-card reveal">
            <div className="project-header">
              <a
    href="https://github.com/123bhumi-web/Job-Portal"
    target="_blank"
    rel="noopener noreferrer"
    className="project-github-link"
    title="View Source Code"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  </a>
            </div>
            <div className="project-details">
              <h3>Job Application Portal</h3>
              <p className="project-date">Mar 2025</p>
              <p className="project-description">
                A full-stack employment application ecosystem based on the MERN stack. Designed to handle role-based panels for recruiters and applicants.
              </p>
              <ul className="project-keypoints">
                <li>Secured routes with JWT authentication & role-based controls.</li>
                <li>Responsive tracking dashboards for recruiters and applicants.</li>
              </ul>
              <div className="project-tech-tags">
                <span>MongoDB</span><span>Express.js</span><span>React.js</span><span>Node.js</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <h2 className="section-title reveal">Technical Skills</h2>
        <div className="skills-grid">
          <div className="glass-card skill-category-card reveal">
            <h3>Programming Languages</h3>
            <div className="skills-list">
              <div className="skill-progress-bar">
                <div className="skill-info"><span>C++</span><span>100%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '100%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>JavaScript</span><span>90%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '85%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>SQL</span><span>80%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '80%' : '0%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card skill-category-card reveal">
            <h3>Frontend Development</h3>
            <div className="skills-list">
              <div className="skill-progress-bar">
                <div className="skill-info"><span>React.js</span><span>85%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '85%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>HTML5 / CSS3</span><span>90%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '90%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>Tailwind CSS</span><span>80%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '80%' : '0%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card skill-category-card reveal">
            <h3>Backend & Databases</h3>
            <div className="skills-list">
              <div className="skill-progress-bar">
                <div className="skill-info"><span>Node.js</span><span>90%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '90%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>Express.js</span><span>90%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '90%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>MongoDB / MySQL</span><span>80%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '80%' : '0%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card skill-category-card reveal">
            <h3>Developer Tools</h3>
            <div className="skills-list">
              <div className="skill-progress-bar">
                <div className="skill-info"><span>Git / GitHub</span><span>100%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '100%' : '0%' }}></div>
                </div>
              </div>
              <div className="skill-progress-bar">
                <div className="skill-info"><span>VS Code</span><span>100%</span></div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: animateSkills ? '100%' : '0%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="achievements" className="achievements-section">
        <h2 className="section-title reveal">Achievements & Impact</h2>
        <div className="achievements-grid">
          <div className="glass-card achievement-card reveal">
            <div className="achievement-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            </div>
            <h3 style={{ marginBottom: "15px" }}>
  Competitive Programming
</h3>
            <div className="cp-stats">
              <div className="cp-stat-item">
                <span className="stat-label">Codeforces:  Highest Rating</span>
                <span className="stat-value"> (1082)</span>
              </div>
              <div className="cp-stat-divider"></div>
              <div className="cp-stat-item">
                <span className="stat-label">CodeChef:  Highest Rating</span>
                <span className="stat-value text-chef"> (1154)</span>
              </div>
            </div>
            
        </div>

          <div className="glass-card achievement-card reveal">
            <div className="achievement-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
            </div>
            <h3>Social Club Responsibility</h3>
            <div className="social-club-info">
              <div className="club-header">
                <h4>Parmarth : The Social Club</h4>
                <span className="club-date">Dec 2023 – Present</span>
              </div>
              <p className="club-location">IET Lucknow</p>
              <p className="club-description">
                Active core member representing Girls Education initiatives and supported social outreach activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <h2 className="section-title reveal">Contact Me</h2>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Let's Connect!</h3>
            <p>
             I’m a Computer Science & Engineering (AI) student passionate about Full-Stack Development and AI. I’m currently seeking internship and software development opportunities. Feel free to reach out if you'd like to discuss projects, internships, or potential collaborations.
            </p>
            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                  <span>Email</span>
                  <a href="mailto:vermabhumi812@gmail.com">vermabhumi812@gmail.com</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <span>Phone</span>
                  <a href="tel:+919696975114">+91-9696975114</a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card contact-form-card reveal">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formValues.name}
                  onChange={handleInputChange}
                  className={formErrors.name ? 'input-error' : ''}
                  placeholder="John Doe"
                />
                {formErrors.name && <span className="error-text">{formErrors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formValues.email}
                  onChange={handleInputChange}
                  className={formErrors.email ? 'input-error' : ''}
                  placeholder="johndoe@example.com"
                />
                {formErrors.email && <span className="error-text">{formErrors.email}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5"
                  value={formValues.message}
                  onChange={handleInputChange}
                  className={formErrors.message ? 'input-error' : ''}
                  placeholder="Hi Bhumi, I'd love to connect..."
                ></textarea>
                {formErrors.message && <span className="error-text">{formErrors.message}</span>}
              </div>
              <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
                {isSubmitting ? <span className="loader">Sending...</span> : 'Send Message'}
              </button>
              {submitSuccess && (
                <div className="success-toast">
                  <span>Message sent successfully!</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <p>Thanks for visiting my portfolio!</p>
          <p>© {new Date().getFullYear()} Bhumi Verma. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}