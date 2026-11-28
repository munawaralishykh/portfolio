
import { useEffect, useState } from "react";
import "./App.css";

import {
  SiPython,
  SiReact,
  SiJavascript,
  SiFlutter,
  SiFirebase,
  SiNodedotjs
} from "react-icons/si";

/* =========================================
   EXPERTISE
========================================= */

const expertise = [
  {
    number: "01",
    title: "Languages",
    tools: ["Python", "PHP", "JavaScript", "HTML", "CSS", "C++", "Java", "SQL", "Laravel"],
  },
  {
    number: "02",
    title: "Frontend & Mobile",
    tools: ["React.js", "HTML5 / CSS3", "Flutter", "Dart"],
  },
  {
    number: "03",
    title: "Backend & Data",
    tools: ["Node.js", "Firebase", "MySQL", "Oracle APEX", "REST APIs", "Automation"],
  },
  {
    number: "04",
    title: "AI / ML",
    tools: ["TensorFlow", "MediaPipe", "Scikit-learn", "NumPy", "Pandas", "Generative AI"],
  },
  {
    number: "05",
    title: "Commerce",
    tools: ["Shopify", "Liquid"],
  },
  {
    number: "06",
    title: "Design & Tools",
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Canva", "Git & GitHub"],
  },
  {
    number: "07",
    title: "Workflow & Environment",
    tools: ["Linux / CLI", "Agile / Scrum", "XAMPP", "Apache Kafka", "Apache Spark"],
  },
  {
    number: "08",
    title: "Growth",
    tools: ["SEO", "Digital Marketing", "Citations"],
  },
];

/* =========================================
   PROJECTS
========================================= */

const projects = [
  {
    number: "01",
    type: "MOBILE APPLICATION",
    title: "Zavira",
    description:
      "A smart emergency response mobile application designed around real-time location tracking, safety alerts and emergency communication.",
    tags: ["Flutter", "Dart", "Firebase", "OpenStreetMap"],
    className: "project-zavira",
  },
  {
    number: "02",
    type: "DIGITAL AGENCY WEBSITE",
    title: "7Vertex",
    description:
      "A modern digital services website created to present development, design, automation and technology solutions through a premium web experience.",
    tags: ["React.js", "JavaScript", "CSS", "Vercel"],
    className: "project-7vertex",
  },
  {
    number: "03",
    type: "AI / MACHINE LEARNING",
    title: "Music Recommendation System",
    description:
      "An AI-based music recommendation project designed to explore personalized recommendations using user and music-related data.",
    tags: ["Python", "AI", "Data", "Recommendation"],
    className: "project-music",
  },
];

/* =========================================
   PROJECT DETAILS
========================================= */

const projectDetails = {
  Zavira: {
    subtitle: "Smart Emergency Response",
    description:
      "A smart emergency response wearable and mobile application designed to provide fast alerts, live location tracking and emergency communication.",
    features: [
      "One-tap panic alert with live GPS location",
      "Real-time location tracking via OpenStreetMap",
      "Firebase-powered emergency contact notifications",
      "Wearable and mobile app synced in real time",
    ],
    technologies: ["Flutter", "Firebase", "GPS", "OpenStreetMap"],
  },

  "7Vertex": {
    subtitle: "Digital Agency Website",
    description:
      "A modern digital services website created to present development, design, automation and technology solutions through a premium web experience.",
    features: [
      "Modern and responsive website interface",
      "Digital services and solutions presentation",
      "Interactive user experience",
      "Optimized website layout",
    ],
    technologies: ["React.js", "JavaScript", "CSS", "Vercel"],
  },

  "Music Recommendation System": {
    subtitle: "AI / Machine Learning",
    description:
      "An AI-based music recommendation project designed to explore personalized recommendations using user and music-related data.",
    features: [
      "Personalized music recommendations",
      "Data-driven recommendation approach",
      "Music preference analysis",
      "Machine learning-based exploration",
    ],
    technologies: ["Python", "AI", "Data", "Recommendation"],
  },
};

/* =========================================
   REUSABLE PROJECT ARTWORK
========================================= */

function ProjectArtwork({ title }) {
  return (
    <>
      {/* ZAVIRA WATCH */}

      {title === "Zavira" && (
        <div className="zavira-visual">
          <div className="zavira-glow"></div>
          <div className="zavira-orbit"></div>

          <div className="zavira-watch">
            <div className="watch-strap"></div>
            <div className="watch-face">
              <span>✦</span>
              <small>SAFE</small>
            </div>
          </div>

          <span className="watch-caption">
            SMART SAFETY WEARABLE
          </span>
        </div>
      )}

      {/* 7VERTEX LAPTOP */}

      {title === "7Vertex" && (
        <div className="vertex-visual">
          <div className="vertex-glow"></div>

          <div className="vertex-laptop">
            <div className="vertex-screen">
              <div className="vertex-screen-top">
                <span>7Vertex</span>

                <div className="vertex-browser-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>

              <div className="vertex-screen-content">
                <h4>
                  Innovative
                  <br />
                  <em>Digital Solutions.</em>
                </h4>

                <span className="vertex-start">
                  Get Started ↗
                </span>
              </div>
            </div>

            <div className="vertex-hinge"></div>

            <div className="vertex-base">
              <div className="vertex-trackpad"></div>
            </div>
          </div>
        </div>
      )}

      {/* MUSIC RECOMMENDATION */}

      {title === "Music Recommendation System" && (
        <div className="music-visual">
          <div className="music-glow"></div>
          <div className="music-disc"></div>

          <div className="music-headphones">
            <span>♫</span>
          </div>

          <div className="music-wave">
            {Array.from({ length: 15 }).map((_, i) => (
              <i key={i}></i>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* =========================================
   MAIN APP
========================================= */

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  /* THEME */

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    document.body.classList.toggle("light-mode", !darkMode);
  }, [darkMode]);

  /* REVEAL ANIMATIONS */

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  /* PROJECT POPUP - ESCAPE & SCROLL LOCK */

  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  /* SCROLL */

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <div className={`portfolio ${darkMode ? "theme-dark" : "theme-light"}`}>
      <div className="background-grid"></div>
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      {/* =====================================
          NAVIGATION
      ===================================== */}

      <header className="navbar">
        <div className="nav-inner">
          <button className="logo" onClick={() => scrollTo("home")}>
            MA<span>.</span>
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <button onClick={() => scrollTo("about")}>About</button>
            <button onClick={() => scrollTo("skills")}>Skills</button>
            <button onClick={() => scrollTo("projects")}>Projects</button>
            <button onClick={() => scrollTo("experience")}>Experience</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </nav>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={() => setDarkMode((previous) => !previous)}
              aria-label="Toggle theme"
              aria-pressed={darkMode}
            >
              {darkMode ? "☼" : "☾"}
            </button>

            <button
              className={`menu-button ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* =====================================
            HERO
        ===================================== */}

        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability reveal">
              <span className="status-dot"></span>
              AVAILABLE FOR FREELANCE & REMOTE WORK
            </div>

            <p className="hero-kicker reveal">
              <span></span>
              BSCS · DEVELOPER · BUILDER
            </p>

            <h1 className="hero-title reveal">
              MUNAWAR
              <br />
              <em>ALI.</em>
            </h1>

            <p className="hero-description reveal">
              I build digital experiences, mobile applications and practical
              software solutions that connect <strong>people, data</strong>{" "}
              and <strong>technology.</strong>
            </p>

            <div className="hero-buttons reveal">
              <button
                className="primary-button"
                onClick={() => scrollTo("projects")}
              >
                Explore Projects <span>↗</span>
              </button>

              <button
                className="secondary-button"
                onClick={() => scrollTo("contact")}
              >
                Let's Work Together
              </button>


<a
  href={`${import.meta.env.BASE_URL}Munawar-CV.pdf`}
  target="_blank"
  rel="noopener noreferrer"
  className="secondary-button"
>
  My CV <span>↗</span>
</a>


            </div>
          </div>

          {/* HERO ORBIT */}

          <div className="hero-visual hero-orbit-only reveal">
            <div className="hero-orbit-grid"></div>

            <div className="hero-orbit-track track-one">
              <span className="orbit-node node-python"><SiPython /></span>
              <span className="orbit-node node-react"><SiReact /></span>
            </div>

            <div className="hero-orbit-track track-two">
              <span className="orbit-node node-js"><SiJavascript /></span>
              <span className="orbit-node node-flutter"><SiFlutter /></span>
            </div>

            <div className="hero-orbit-track track-three">
              <span className="orbit-node node-firebase"><SiFirebase /></span>
              <span className="orbit-node node-nodejs"><SiNodedotjs /></span>
            </div>

            <div className="hero-orbit-center">
              <span>MA</span>
              <small>CREATIVE DEVELOPER</small>
            </div>

            <div className="hero-orbit-label">
              IDEAS · CODE · INNOVATION
            </div>
          </div>
        </section>

        {/* =====================================
            TECHNOLOGY MARQUEE
        ===================================== */}

        <div className="marquee">
          <div className="marquee-track">
            {[1, 2].map((group) => (
              <div className="marquee-group" key={group}>
                <span className="tech-item"><b>Py</b> Python</span>
                <span className="tech-item"><b>JS</b> JavaScript</span>
                <span className="tech-item"><b>C++</b> C++</span>
                <span className="tech-item"><b>⚛</b> React.js</span>
                <span className="tech-item"><b>⬡</b> Node.js</span>
                <span className="tech-item"><b>◈</b> Flutter</span>
                <span className="tech-item"><b>D</b> Dart</span>
                <span className="tech-item"><b>FB</b> Firebase</span>
                <span className="tech-item"><b>SQL</b> MySQL</span>
                <span className="tech-item"><b>⌘</b> Git & GitHub</span>
                <span className="tech-item"><b>F</b> Figma</span>
                <span className="tech-item"><b>HTML</b> HTML & CSS</span>
              </div>
            ))}
          </div>
        </div>

        {/* =====================================
            ABOUT
        ===================================== */}

        <section className="section about-section about-redesign" id="about">
          <div className="about-top reveal">
            <span className="about-label-number">01</span>
            <span className="about-label">ABOUT</span>
          </div>

          <div className="about-redesign-grid">
            <div className="about-main reveal">
              <h2 className="about-new-title">
                Turning ideas
                <br />
                into <em>digital reality.</em>
              </h2>

              <div className="about-underline"></div>

              <p className="about-intro">
                I'm <strong>Munawar Ali</strong>, a Computer Science student
                and developer who enjoys building useful products from idea
                to deployment.
              </p>

              <p>
                My work sits between software development, mobile applications,
                databases and modern web technologies. I like understanding
                the problem first, then creating a clean and practical
                solution around it.
              </p>

              <p>
                From location-based applications to AI projects and complete
                websites, I focus on building interfaces that feel clear,
                responsive and purposeful.
              </p>

              <div className="about-slashes">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <button
                className="about-contact-btn"
                onClick={() => scrollTo("contact")}
              >
                Let's Work Together <span>↗</span>
              </button>
            </div>

            {/* PORTRAIT */}

            <div className="about-portrait premium-portrait reveal">
              <div className="portrait-grid"></div>
              <div className="portrait-backdrop"></div>
              <div className="portrait-outline"></div>

             <div className="portrait-photo">
  <img src={`${import.meta.env.BASE_URL}images/munawar.jpg`} alt="Munawar Ali" />
</div>

              <div className="portrait-index">
                <span>01</span>
                <span>DEVELOPER / CREATOR</span>
              </div>

              <div className="floating-info">
                <span className="info-symbol">✳</span>
                <div>
                  <small>MY APPROACH</small>
                  <strong>
                    Ideas into
                    <br />
                    Digital Reality
                  </strong>
                </div>
              </div>

              <div className="floating-code">
                <div className="code-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span>const passion =</span>
                <strong>"Building"</strong>
                <span>;</span>
              </div>

              <div className="portrait-caption">
                <span>BASED IN</span>
                <strong>PAKISTAN ↗</strong>
              </div>

              <div className="portrait-decoration"></div>
            </div>
          </div>

          <div className="about-wave about-wave-one"></div>
          <div className="about-wave about-wave-two"></div>
          <div className="about-spark">✦</div>
        </section>

        {/* =====================================
            SKILLS / EXPERTISE
        ===================================== */}

        <section
          className="section skills-section expertise-section"
          id="skills"
        >
          <div className="expertise-top reveal">
            <div className="expertise-label">
              <span>02</span>
              <p>EXPERTISE</p>
            </div>

            <div className="expertise-stats">
              <div>
                <strong>40</strong>
                <span>TECHNOLOGIES</span>
              </div>

              <div>
                <strong>08</strong>
                <span>AREAS OF EXPERTISE</span>
              </div>
            </div>
          </div>

          <h2 className="expertise-heading reveal">
            Tools I use to
            <br />
            <em>make things happen.</em>
          </h2>

          <div className="expertise-grid">
            {expertise.map((category) => (
              <article
                className="expertise-card reveal"
                key={category.number}
              >
                <div className="expertise-card-top">
                  <span>{category.number}</span>
                  <i>↗</i>
                </div>

                <h3>{category.title}</h3>

                <div className="expertise-tools">
                  {category.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* =====================================
            PROJECTS
        ===================================== */}

        <section className="section projects-section" id="projects">
          <div className="projects-heading-row reveal">
            <div className="section-heading">
              <span className="section-number">03</span>
              <div>
                <p>SELECTED WORK</p>
                <h2>
                  Things I've
                  <br />
                  <em>built.</em>
                </h2>
              </div>
            </div>

            <p className="projects-intro">
              A collection of projects that showcase my skills,
              creativity and problem-solving.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article
                className={`project-card project-card-redesign reveal ${project.className}`}
                key={project.number}
              >
                <div className="project-number">{project.number}</div>

                <div className="project-info">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                {/* PROJECT CARD VISUAL */}

                <div className="project-art project-art-redesign">
                  <ProjectArtwork title={project.title} />
                </div>

                <button
                  type="button"
                  className="project-arrow"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View ${project.title} details`}
                >
                  ↗
                </button>
              </article>
            ))}
          </div>

          <div className="projects-bottom">
            <span></span>
          </div>

          {/* PROJECT DETAILS POPUP */}

          {selectedProject && (
            <div
              className="project-modal-overlay"
              onClick={() => setSelectedProject(null)}
            >
              <div
                className="project-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="project-modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  ×
                </button>

                <div className="project-modal-content">
                  <div className="project-modal-info">
                    <span className="modal-index">
                      {selectedProject.number} / 03 · {selectedProject.type}
                    </span>

                    <h2>{selectedProject.title}</h2>

                    <h4>
                      {projectDetails[selectedProject.title].subtitle}
                    </h4>

                    <p className="modal-description">
                      {projectDetails[selectedProject.title].description}
                    </p>

                    <ul className="modal-features">
                      {projectDetails[selectedProject.title].features.map(
                        (feature) => (
                          <li key={feature}>{feature}</li>
                        )
                      )}
                    </ul>

                    <div className="modal-technologies">
                      {projectDetails[selectedProject.title].technologies.map(
                        (tech) => (
                          <span key={tech}>{tech}</span>
                        )
                      )}
                    </div>

                    <button
                      type="button"
                      className="modal-discuss-button"
                      onClick={() => {
                        setSelectedProject(null);
                        setShowContactForm(true);

                        setTimeout(() => {
                          document.getElementById("contact")?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }, 150);
                      }}
                    >
                      Let's Talk About This Project <span>↗</span>
                    </button>
                  </div>

                  {/* POPUP VISUAL */}

                  <div
                    className={`modal-project-art ${selectedProject.className}`}
                  >
                    <ProjectArtwork title={selectedProject.title} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

       
<section className="section experience-section" id="experience">
  <div className="journey-wrapper">

    <div className="journey-heading">
      <span className="journey-kicker">04&nbsp; JOURNEY</span>
      <h2>Education &<br />experience.</h2>
    </div>

    <div className="journey-timeline">

      {/* EDUCATION */}
      <div className="journey-item">
        <div className="journey-date">CURRENT</div>

        <div className="journey-marker">
          <span></span>
        </div>

        <div className="journey-card">
          <div className="journey-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M5 23L32 9L59 23L32 37L5 23Z"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinejoin="round"/>
              <path d="M16 29V43C25 51 39 51 48 43V29"
                stroke="currentColor" strokeWidth="2.5"/>
              <path d="M59 24V42"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round"/>
              <circle cx="59" cy="46" r="3"
                stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>

          <div className="journey-card-content">
            <span className="journey-company">EDUCATION</span>
            <h3>BS Computer Science</h3>
            <small>▣ Final Year · Last Semester</small>
            <p>
              Building a strong foundation in software development,
              databases, web technologies and modern computing.
            </p>
          </div>

          <span className="journey-number">01</span>
        </div>
      </div>

      {/* INTERNSHIP */}
      <div className="journey-item">
        <div className="journey-date">INTERNSHIP</div>

        <div className="journey-marker">
          <span></span>
        </div>

        <div className="journey-card">
          <div className="journey-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="8" y="20" width="48" height="34"
                rx="5" stroke="currentColor" strokeWidth="2.5"/>
              <path d="M23 20V14C23 11.8 24.8 10 27 10H37C39.2 10 41 11.8 41 14V20"
                stroke="currentColor" strokeWidth="2.5"/>
              <path d="M8 34C21 42 43 42 56 34"
                stroke="currentColor" strokeWidth="2.5"/>
              <path d="M29 35H35"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round"/>
            </svg>
          </div>

          <div className="journey-card-content">
            <span className="journey-company">
              PREMIER TUBULAR INSPECTION SERVICES (PVT) LTD
            </span>
            <h3>Data Analytics Intern</h3>
            <small>▣ Internship · Data Analytics Function</small>
            <p>
              Worked within the company's data analytics function,
              gaining practical exposure to data-driven workflows
              and business-oriented analysis.
            </p>
          </div>

          <span className="journey-number">02</span>
        </div>
      </div>

    </div>
  </div>
</section>


        {/* =====================================
            CONTACT
        ===================================== */}

        <section className="section contact-section" id="contact">
          <div className="contact-grid">
            <div className="contact-heading reveal">
              <span className="section-number">05</span>
              <p>CONTACT</p>

              <h2>
                Have an idea?
                <br />
                <em>Let's build it.</em>
              </h2>

              <p className="contact-description">
                Whether you need a website, mobile application or a developer
                for your next project, let's talk.
              </p>

              <button
                type="button"
                className="lets-talk-button"
                onClick={() => setShowContactForm((previous) => !previous)}
                aria-expanded={showContactForm}
              >
                {showContactForm ? "Close Form" : "Let's Talk"}
                <span>{showContactForm ? "−" : "↗"}</span>
              </button>
            </div>

            <div className="contact-details reveal">
              {/* FORMSPREE CONTACT FORM */}

              {showContactForm && (
                <form
                  className="contact-form"
                  action="https://formspree.io/f/mljbkeag"
                  method="POST"
                >
                  <h3>Let's start a conversation.</h3>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    autoComplete="name"
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email Address"
                    autoComplete="email"
                    required
                  />

                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                  />

                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    rows="5"
                    required
                  />

                  <button type="submit" className="form-submit">
                    Send Message <span>↗</span>
                  </button>
                </form>
              )}

              {/* EMAIL */}

              <a
                href="mailto:munawaralishykh9@gmail.com"
                className="contact-link"
              >
                <span>EMAIL</span>
                <strong>munawaralishykh9@gmail.com</strong>
                <i>↗</i>
              </a>

              {/* PHONE */}

              <a href="tel:03312907009" className="contact-link">
                <span>PHONE</span>
                <strong>0331 2907009</strong>
                <i>↗</i>
              </a>

              {/* LINKEDIN */}

              <a
                href="https://pk.linkedin.com/in/munawar-sikandar-ali-shaikh-b3021b2b2"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span>LINKEDIN</span>
                <strong>Munawar Ali</strong>
                <i>↗</i>
              </a>

              {/* GITHUB */}

              <a
                href="https://github.com/munawaralishykh"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span>GITHUB</span>
                <strong>GitHub</strong>
                <i>↗</i>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="footer">
        <div>
          <strong>MA<span>.</span></strong>
          <p>Designing. Developing. Deploying.</p>
        </div>

        <div className="footer-center">
          <span>© {new Date().getFullYear()} MUNAWAR ALI</span>
        </div>

        <button onClick={() => scrollTo("home")} className="back-top">
          BACK TO TOP ↑
        </button>
      </footer>
    </div>
  );
}

export default App;
