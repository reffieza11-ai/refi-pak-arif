import "./index.css";

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "Website toko online dengan tampilan modern, responsive, dan fitur keranjang belanja.",
    tech: ["React", "CSS", "JavaScript"],
  },
  {
    title: "Dashboard Admin",
    description:
      "Dashboard admin untuk menampilkan data pengguna, statistik, dan aktivitas aplikasi.",
    tech: ["React", "Vite", "CSS"],
  },
  {
    title: "Landing Page",
    description:
      "Landing page modern untuk memperkenalkan produk atau layanan secara profesional.",
    tech: ["HTML", "CSS", "React"],
  },
];

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Port<span>folio.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-small">HELLO, I'M</p>

          <h1>
            Your <span>Creative</span>
            <br />
            Developer.
          </h1>

          <p className="hero-description">
            Saya seorang web developer yang suka membuat website modern,
            responsif, dan memiliki pengalaman pengguna yang menarik.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              Lihat Project
            </a>

            <a href="#contact" className="btn secondary">
              Hubungi Saya
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <div className="profile-placeholder">👨‍💻</div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about">
        <div className="section-title">
          <p>ABOUT ME</p>
          <h2>Tentang Saya</h2>
        </div>

        <div className="about-content">
          <div className="about-card">
            <span className="about-number">01</span>
            <h3>Siapa Saya?</h3>
            <p>
              Saya adalah seorang developer yang tertarik dengan dunia
              teknologi dan pengembangan website. Saya senang mengubah ide
              menjadi produk digital yang menarik dan mudah digunakan.
            </p>
          </div>

          <div className="about-card">
            <span className="about-number">02</span>
            <h3>Tujuan Saya</h3>
            <p>
              Terus belajar teknologi baru, meningkatkan kemampuan programming,
              dan membuat project yang memberikan solusi nyata bagi pengguna.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills-section">
        <div className="section-title">
          <p>MY SKILLS</p>
          <h2>Teknologi yang Saya Gunakan</h2>
        </div>

        <div className="skills">
          <div className="skill">
            <div className="skill-icon">⚛️</div>
            <h3>React</h3>
            <p>Membangun UI interaktif dan component-based.</p>
          </div>

          <div className="skill">
            <div className="skill-icon">⚡</div>
            <h3>Vite</h3>
            <p>Development environment yang cepat dan modern.</p>
          </div>

          <div className="skill">
            <div className="skill-icon">🎨</div>
            <h3>CSS</h3>
            <p>Membuat tampilan website responsive dan menarik.</p>
          </div>

          <div className="skill">
            <div className="skill-icon">JS</div>
            <h3>JavaScript</h3>
            <p>Membuat website lebih dinamis dan interaktif.</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section projects-section">
        <div className="section-title">
          <p>MY WORK</p>
          <h2>Project Terbaru</h2>
        </div>

        <div className="projects">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-image project-${index + 1}`}>
                <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tags">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <a href="#contact" className="project-link">
                  Lihat Project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="contact-content">
          <p className="hero-small">GET IN TOUCH</p>

          <h2>
            Mari membuat sesuatu
            <br />
            <span>yang keren bersama.</span>
          </h2>

          <p>
            Punya project atau ingin bekerja sama? Jangan ragu untuk
            menghubungi saya.
          </p>

          <a
            href="mailto:emailkamu@gmail.com"
            className="btn primary contact-btn"
          >
            Email Saya
          </a>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © {new Date().getFullYear()} Your Name. Made with React & Vite.
        </p>
      </footer>
    </div>
  );
}

export default App;