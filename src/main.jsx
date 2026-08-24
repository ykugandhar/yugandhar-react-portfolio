import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Menu, X,
  Code2, Database, Server, BrainCircuit, ExternalLink, Download,
  GraduationCap, Award, ChevronDown, Sparkles, BriefcaseBusiness
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Kornu Yugandhar",
  role: "AI & ML Graduate • Java Developer • Web Developer",
  location: "Hyderabad, Telangana",
  phone: "+91-9182157758",
  email: "yugandharkornu123@email.com",
  github: "https://github.com/ykugandhar",
  linkedin: "https://linkedin.com/in/kornu-yugandhar-16551a418/",
  resume: "/resume.pdf"
};

const skills = [
  { icon: Code2, title: "Frontend Development", items: ["HTML5", "CSS3", "JavaScript ES6+", "React.js", "Tailwind CSS"] },
  { icon: Server, title: "Java & Backend", items: ["Core Java", "OOP", "JDBC", "Spring Core", "Exception Handling"] },
  { icon: Database, title: "Database", items: ["MySQL", "SQL", "CRUD", "Relational Data"] },
  { icon: BrainCircuit, title: "AI / ML", items: ["Python", "TensorFlow", "Keras", "Scikit-learn", "NLTK", "Streamlit"] },
  { icon: BriefcaseBusiness, title: "Programming Concepts", items: ["DSA", "Collections", "Java 8", "Problem Solving"] },
  { icon: Github, title: "Tools", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"] }
];

const projects = [
  {
    title: "CrickStore",
    type: "Responsive E-commerce Website",
    description: "A cricket shopping website where users can browse bats, balls, jerseys, gloves, helmets and accessories through responsive product cards and interactive shopping UI.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/ykugandhar"
  },
  {
    title: "SareeVerse",
    type: "E-commerce Web Application",
    description: "A responsive e-commerce application with authentication, product search, product browsing, cart, wishlist and order-management features.",
    tags: ["React.js", "Supabase", "Axios", "React Router"],
    link: "https://github.com/ykugandhar"
  },
  {
    title: "Expense Tracker",
    type: "Personal Finance Web Application",
    description: "A responsive expense-management application for recording and organizing daily income and expenses with a clean, user-friendly dashboard and interactive UI.",
    tags: ["React.js", "JavaScript", "CSS", "Responsive UI"],
    link: "https://github.com/ykugandhar/expense-tracker-react"
  },
  {
    title: "PrimeMovies",
    type: "Movie Discovery Application",
    description: "A movie discovery application with dynamic search suggestions, movie details, favorites and watchlist functionality using a movie API.",
    tags: ["React.js", "OMDb API", "JavaScript", "CSS"],
    link: "https://github.com/ykugandhar"
  },
  {
    title: "UrbanFarm",
    type: "Agriculture-themed Website",
    description: "A responsive agriculture-themed website with modern UI components, animations, responsive layouts and hover interactions.",
    tags: ["HTML", "CSS", "Responsive UI"],
    link: "https://github.com/ykugandhar"
  },
  {
    title: "Seasonal Soil Moisture Prediction",
    type: "AI / Machine Learning",
    description: "Developed ANN, CNN and LSTM models to predict soil moisture using seasonal datasets and deployed the complete solution with Streamlit.",
    tags: ["Python", "TensorFlow", "Keras", "Streamlit"],
    link: "https://github.com/ykugandhar"
  },
  {
    title: "Expense Tracker",
    type: "React Web Application",
    description: "A responsive expense-tracking application for recording, organizing and reviewing personal expenses through a clean React-based interface.",
    tags: ["React.js", "JavaScript", "CSS", "GitHub"],
    link: "https://github.com/ykugandhar/expense-tracker-react"
  },
  {
    title: "Smart Summarization Tool",
    type: "Python Application",
    description: "An intelligent document summarizer with multilingual support, entity recognition, graphical visualization and robust error handling.",
    tags: ["Python", "NLTK", "Pandas", "Matplotlib"],
    link: "https://github.com/ykugandhar"
  }
];

const education = [
  { years: "2022 — 2026", title: "Malla Reddy College of Engineering & Technology", subtitle: "B.Tech — Computer Science Engineering (AI & ML)", detail: "CGPA: 8.14" },
  { years: "2020 — 2022", title: "AIIMS Junior College, Srikakulam", subtitle: "Intermediate — MPC", detail: "85%" },
  { years: "2015 — 2020", title: "Z.P.H.S Metturu", subtitle: "Secondary School Certificate (SSC)", detail: "10.0" }
];

const certificates = [
  "IBM (Coursera) — Python for Data Science, AI & Development",
  "AWS Academy Graduate — Machine Learning Foundations",
  "AWS Academy Graduate — Cloud Foundations",
  "Oracle Academy — Solve It with SQL Workshop",
  "Cambridge — Certificate of Completion"
];

function App() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const closeMenu = () => setMenu(false);

  return (
    <div className="app">
      <header className="nav-wrap">
        <nav className="nav container">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">YK</span>
            <span>Yugandhar<span className="dot">.</span></span>
          </a>

          <div className={`nav-links ${menu ? "open" : ""}`}>
            {["Home", "About", "Skills", "Projects", "Education", "Certificates", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
            <a className="nav-cta" href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15}/>
            </a>
          </div>

          <div className="nav-actions">
            <button className="theme-btn" onClick={() => setDark(v => !v)} aria-label="Toggle theme">
              {dark ? "☀" : "☾"}
            </button>
            <button className="menu-btn" onClick={() => setMenu(v => !v)} aria-label="Open menu">
              {menu ? <X/> : <Menu/>}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>

          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span></span> Open to entry-level opportunities</div>
              <p className="hello">Hello, I'm</p>
              <h1>Kornu <em>Yugandhar</em></h1>
              <h2 className="hero-role">AI & ML Graduate <b>•</b> Java Developer <b>•</b> Web Developer</h2>
              <p className="hero-text">
                I build practical web applications and software solutions using Java, React.js,
                MySQL and Python. I enjoy solving problems, learning backend technologies and
                turning ideas into clean, responsive applications.
              </p>

              <div className="hero-buttons">
                <a className="btn primary" href="#projects">View My Work <ArrowUpRight size={18}/></a>
                <a className="btn secondary" href={profile.resume} download>Download Resume <Download size={17}/></a>
              </div>

              <div className="social-row">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
                <a href={`mailto:${profile.email}`}><Mail size={18}/> Email</a>
              </div>
            </div>

            <div className="portrait-area">
              <div className="portrait-ring ring-one"></div>
              <div className="portrait-ring ring-two"></div>
              <div className="portrait-card">
                <img
  src={`${import.meta.env.BASE_URL}profile.jpg`}
  alt="Kornu Yugandhar profile portrait"
/>
                <div className="portrait-caption">
                  <span className="status-dot"></span>
                  <div><strong>Developer</strong><small>Java • React • AI/ML</small></div>
                </div>
              </div>
              <div className="floating-badge badge-one"><Code2 size={16}/> Java + React</div>
              <div className="floating-badge badge-two"><BrainCircuit size={16}/> AI / ML</div>
            </div>
          </div>

          <a href="#about" className="scroll-hint"><ChevronDown size={17}/> Explore portfolio</a>
        </section>

        <section id="about" className="section">
          <div className="container two-col">
            <div>
              <p className="section-kicker">01 — About Me</p>
              <h2>Curious about technology. <span>Focused on building.</span></h2>
            </div>
            <div className="about-text">
              <p>
                I am a Computer Science Engineering graduate specializing in Artificial Intelligence
                and Machine Learning. My interests span Java backend development, modern web
                development and practical AI/ML applications.
              </p>
              <p>
                I have worked with Core Java, OOP, Collections, Java 8, JDBC, Spring Core and MySQL,
                alongside React.js, JavaScript, HTML, CSS and Python-based AI/ML tools.
              </p>
              <p>
                I enjoy learning by building projects that solve real-world problems and improve my
                understanding of software engineering.
              </p>

              <div className="stats">
                <div><strong>8.14</strong><small>CGPA</small></div>
                <div><strong>6+</strong><small>Projects</small></div>
                <div><strong>5+</strong><small>Certificates</small></div>
                <div><strong>2</strong><small>Languages</small></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <div><p className="section-kicker">02 — Skills</p><h2>My technical toolkit</h2></div>
              <p>Technologies, frameworks and programming concepts I use while learning and building.</p>
            </div>
            <div className="skill-grid">
              {skills.map(({icon: Icon, title, items}) => (
                <article className="skill-card" key={title}>
                  <div className="skill-icon"><Icon size={22}/></div>
                  <h3>{title}</h3>
                  <div className="tags">{items.map(x => <span key={x}>{x}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="section-head">
              <div><p className="section-kicker">03 — Projects</p><h2>Selected work</h2></div>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a>
            </div>
            <div className="project-grid">
              {projects.map((p, i) => (
                <article className="project-card" key={p.title}>
                  <div className="project-top"><span className="project-number">0{i + 1}</span><span className="project-type">{p.type}</span></div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                  <a href={p.link} target="_blank" rel="noreferrer" className="project-link">View on GitHub <ExternalLink size={15}/></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section section-alt">
          <div className="container two-col">
            <div>
              <p className="section-kicker">04 — Education</p>
              <h2>My <span>learning journey.</span></h2>
              <p className="side-note">A foundation in computer science, AI/ML and software development.</p>
            </div>
            <div className="timeline">
              {education.map((e, i) => (
                <div className="timeline-item" key={e.title}>
                  <div className="timeline-dot">{i === 0 ? <GraduationCap size={16}/> : i + 1}</div>
                  <div className="timeline-content">
                    <span className="date">{e.years}</span>
                    <h3>{e.title}</h3>
                    <p>{e.subtitle}</p>
                    <b>{e.detail}</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="certificates" className="section">
          <div className="container">
            <div className="section-head">
              <div><p className="section-kicker">05 — Certifications</p><h2>Continuous learning</h2></div>
              <Award className="section-symbol" size={38}/>
            </div>
            <div className="certificate-grid">
              {certificates.map((c, i) => (
                <div className="certificate" key={c}>
                  <span className="certificate-no">0{i + 1}</span>
                  <Award size={18}/>
                  <p>{c}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container contact-box">
            <div>
              <p className="section-kicker">06 — Contact</p>
              <h2>Let's build something <span>meaningful.</span></h2>
              <p>Looking for opportunities where I can contribute, learn and grow as a Java or full-stack developer.</p>
              <div className="contact-buttons">
                <a className="btn primary" href={`mailto:${profile.email}`}>Send an Email <Mail size={17}/></a>
                <a className="btn secondary" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Linkedin size={17}/></a>
              </div>
            </div>

            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail/><span><small>Email</small>{profile.email}</span></a>
              <a href={`tel:${profile.phone}`}><Phone/><span><small>Phone</small>{profile.phone}</span></a>
              <div className="location"><MapPin/><span><small>Location</small>{profile.location}</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer">
          <div><strong>Kornu Yugandhar</strong><span>Java Developer • Web Developer</span></div>
          <span>© {new Date().getFullYear()} All Rights Reserved.</span>
          <div className="footer-social">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/></a>
            <a href={`mailto:${profile.email}`}><Mail size={17}/></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
