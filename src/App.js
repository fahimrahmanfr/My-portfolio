
import React from 'react'
import './style.css'

const skills = [
  { name: 'Programming', detail: 'Building a foundation in software development', icon: '</>' },
  { name: 'Artificial Intelligence', detail: 'Exploring intelligent technologies and applications', icon: '✳' },
  { name: 'Cybersecurity', detail: 'Learning security principles and digital protection', icon: '⌘' },
  { name: 'Integrated Networking', detail: 'Understanding networks and ICT infrastructure', icon: '⌁' },
  { name: 'Microsoft Office', detail: 'Working with files and spreadsheets with raw data', icon: '▦' },
  { name: 'Web Development', detail: 'Creating responsive web experiences with frontend and backend', icon: '◈' },
]

const projects = [
  {
    number: '01',
    name: 'Personal Portfolio',
    category: 'WEB DEVELOPMENT',
    description: 'A personal portfolio built with React to present my background, skills and projects.',
    tags: ['React', 'CSS', 'JavaScript'],
    link: '#contact',
  },
  {
    number: '02',
    name: 'Project Two',
    category: 'YOUR PROJECT CATEGORY',
    description: 'Add a short explanation of a project you have completed, what it does and what you learned.',
    tags: ['Technology', 'Development'],
    link: '#contact',
  },
  {
    number: '03',
    name: 'Project Three',
    category: 'YOUR PROJECT CATEGORY',
    description: 'Showcase another academic, personal or practical project here.',
    tags: ['CSE', 'Problem Solving'],
    link: '#contact',
  },
]

function App() {
  return (
    <main className="portfolio">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <nav className="navbar">
        <a className="brand" href="#home">PORTFOLIO<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-cta" href="#contact">Let's Talk ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO LEARNING
          </div>

          <h1>
            FAHIM BIN ABDUR RAHMAN <span className="gradient-text"></span>
          </h1>

          <h2>
          <span className="muted"></span><br />
            <span className="gradient-text">Technology Enthusiast.</span>
          </h2>

          <p className="hero-description">
          Driven by a passion for technology and software development, with a commitment to solving real-world problems through innovative solutions that positively impact humanity and contribute to a better society.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">Explore My Work ↗</a>
            <a href="#contact" className="button-outline">Get In Touch</a>
          </div>

          <div className="hero-meta">
          </div>
          </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="visual-core">
            <span className="core-symbol">&lt;/&gt;</span>
            <span className="core-caption">I believe in THINK · BUILD ·</span>
          </div>
          <div className="floating-card card-top">
            <span className="floating-icon">✳</span>
            <span>Curiosity</span>
          </div>
          <div className="floating-card card-bottom">
            <span className="floating-icon">⌘</span>
            <span>Innovation</span>
          </div>
          <span className="visual-coordinate">23°48'N / 90°24'E</span>
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-track">
          <span>ARTIFICIAL INTELLIGENCE ✳</span>
          <span>CYBERSECURITY ✳</span>
          <span>NETWORKING ✳</span>
          <span>INNOVATION ✳</span>
        </div>
      </div>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">1/ ABOUT ME</p>
        </div>

        <div className="about-content">
          <p className="about-lead">
          A CSE student with professional experience in Microsoft Office, Artificial Intelligence, Cybersecurity, and Integrated Networking, complemented by a growing foundation in programming, software engineering, and modern ICT solutions.
          </p>
          <p className="body-copy">
            My interests include programming, Artificial Intelligence,
            Cybersecurity, Integrated Networking and practical technology
            solutions. I believe in continuous learning, thoughtful
            problem-solving and using technology to create positive impact.
          </p>
          <a href="#contact" className="text-link">Let's connect <span>↗</span></a>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">2/ WHAT I EXPLORE</p>
          <h2>Areas of <span className="gradient-text">expertise.</span></h2>
          <p className="section-intro">
            A growing skill set built through academic learning, practical
            exploration and continuous development.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.name}>
              <div className="skill-top">
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-number">0{index + 1}</span>
              </div>
              <h3>{skill.name}</h3>
              <p>{skill.detail}</p>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading project-heading">
          <div>
            <p className="eyebrow">3/ SELECTED WORK</p>
            <h2>Ideas into <span className="gradient-text">projects.</span></h2>
          </div>
          <p className="section-intro">
            A collection of academic and personal work. More projects
            will be added as I continue building In Shaa Allah.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-art">
                <span className="project-art-symbol">&lt; / &gt;</span>
                <span className="project-art-caption">CREATIVE / TECHNICAL</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a className="project-link" href={project.link}>Explore project <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey-section" id="journey">
        <div className="section-heading">
          <p className="eyebrow">4/ MY JOURNEY</p>
          <h2>Learning. Growing. <span className="gradient-text">Building.</span></h2>
        </div>

        <div className="journey-grid">
          <article className="journey-card">
            <span className="journey-label">EDUCATION</span>
            <h3>Computer Science & Engineering</h3>
            <p>Stamford University Bangladesh, Dhaka</p>
            <span className="journey-note">2023 to 2026</span>
          </article>

          <article className="journey-card">
            <span className="journey-label">EXPERIENCE</span>
            <h3>Operating System scan using "C" language</h3>
            <p>Implementor, at IDE Codeblocks instructed by Senior Lecturer Mahbuba Yesmin Turaba, Department of ICT, CU .</p>
            <span className="journey-note">January'25 to Jun'25</span>
          </article>

          <article className="journey-card">
            <span className="journey-label">CERTIFICATIONS</span>
            <h3>Cyber Hygiene</h3>
            <p>Cyber Hygiene training complementation certificate jointly organised by "The Asia Foundation" & "SAJIDA Foundation".</p>
            <span className="journey-note">October 2025</span>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">5/ GET IN TOUCH</p>
        <h2>Have an idea?<br /><span className="gradient-text">Let's make it happen.</span></h2>
        <p className="contact-description">
          Interested in technology, collaboration or simply having
          a meaningful conversation? I'd love to hear from you.
        </p>
        <a className="button-primary contact-button" href="mailto:fahim.sub2023@gmail.com">
          Email Me ↗
        </a>
        <div className="social-links">
          <a href="https://github.com/fahimrahmanfr/" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com/fahimbinabdurrahman/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://instagram.com/fahim_bin_abdur_rahman/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">PORTFOLIO<span>.</span></a>
        <p>Designed with curiosity. Built with purpose.</p>
        <span>© 2026 FAHIM BIN ABDUR RAHMAN</span>
      </footer>
    </main>
  )
}

export default App
