import "./App.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profileImg from "./assets/profile.jpg";
import profile01Img from "./assets/profile01.jpg";
export default function App() {
  const skills = [
    { name: "React", level: "90%" },
    { name: "Node.js", level: "85%" },
    { name: "Express", level: "80%" },
    { name: "MongoDB", level: "78%" },
    { name: "PostgreSQL", level: "75%" },
    { name: "Tailwind", level: "82%" },
    { name: "UI Design", level: "70%" },
    { name: "Git/GitHub", level: "88%" },
  ];

  const experiences = [
    {
      role: "Frontend Developer (Freelance)",
      period: "2025 — Present",
      desc: "พัฒนาเว็บด้วย React/Vite ทำหน้า Landing/Portfolio และเชื่อม API ตามงานลูกค้า",
    },
    {
      role: "Backend Developer (Project)",
      period: "2024 — 2025",
      desc: "ทำ REST API ด้วย Node.js/Express จัดการ Auth, CRUD, และออกแบบฐานข้อมูล",
    },
  ];

  return (
    <div className="page">
      <header className="nav">
        <div className="nav__brand">WIWAT KHANHOM</div>

        <nav className="nav__links">
          <a href="#about">ABOUT</a>
          <a href="#capabilities">CAPABILITIES</a>
          <a href="#experience">EXPERIENCE</a>
        </nav>

        <div className="nav__actions">
          <button className="btn btn--ghost">CONTACT</button>
          <button className="btn btn--primary">DOWNLOAD CV</button>
        </div>
       </header>
      <main className="container">
        {/* HERO */}
        <section className="hero">
          <div className="hero__left">
            <p className="kicker">CURRENT CHALLENGE</p>

            <h1 className="hero__title">
              HI, I AM <br />
              <span>CHAMNITORN C.</span>
            </h1>

            <p className="hero__desc">
              นักพัฒนาเว็บไซ์ จากสาขาวิศวกรรมคอมพิวเตอร์ จากมหาวิทยาลัยเอเชียอาคเนย์
            </p>
            
            <div className="hero__cta">
              <button className="btn btn--primary">CONTACT ME</button>
              <div className="iconRow">
                <a className="iconBtn" href="#" aria-label="GitHub">
                  ⟡
                </a>
                <a className="iconBtn" href="#" aria-label="LinkedIn">
                  in
                </a>
              </div>
            </div>
          </div>

          <div className="hero__right">
            <div className="portraitCard">
              <img
                className="portraitCard__img"
                src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=70"
                alt="Portrait"
              />
              <div className="portraitCard__glow" />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="section__head">
            <h2 className="section__title">ABOUT ME</h2>
            <div className="section__line" />
          </div>

          <div className="about__grid">
            <div className="about__text card">
              <h3 className="card__title">ผมเป็นนักพัฒนาที่ชอบ “ทำให้เสร็จ”</h3>
              <p className="muted">
                โฟกัสงาน Frontend ให้ดูดีและใช้งานง่าย พร้อมต่อ Backend/Database
                ให้ระบบวิ่งได้จริง เหมาะกับงาน Portfolio, Landing, Dashboard และระบบหลังบ้าน
              </p>

              <div className="about__mini">
                <div className="pill">React / Vite</div>
                <div className="pill">Node / Express</div>
                <div className="pill">DB Design</div>
                <div className="pill">Deploy</div>
              </div>

              <div className="about__actions">
                <button className="btn btn--ghost">READ MORE</button>
                <div className="iconRow">
                  <a className="iconBtn" href="#" aria-label="Facebook">
                    f
                  </a>
                  <a className="iconBtn" href="#" aria-label="X">
                    x
                  </a>
                </div>
              </div>
            </div>

            <div className="about__image card">
              <img
                className="wideImg"
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=70"
                alt="Working"
              />
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="capabilities" className="section">
          <div className="section__head">
            <h2 className="section__title">MY CAPABILITIES</h2>
            <div className="section__line" />
          </div>

          <div className="skills card">
            <div className="skills__grid">
              {skills.map((s) => (
                <div key={s.name} className="skill">
                  <div className="skill__top">
                    <span className="skill__name">{s.name}</span>
                    <span className="skill__level">{s.level}</span>
                  </div>
                  <div className="bar">
                    <div className="bar__fill" style={{ width: s.level }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="section__head">
            <h2 className="section__title">MY EXPERIENCE</h2>
            <div className="section__line" />
          </div>

          <div className="exp card">
            {experiences.map((e, idx) => (
              <div key={idx} className="exp__item">
                <div className="exp__dot" />
                <div className="exp__content">
                  <div className="exp__meta">
                    <h3 className="exp__role">{e.role}</h3>
                    <span className="exp__period">{e.period}</span>
                  </div>
                  <p className="muted">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p className="muted">
            © {new Date().getFullYear()} CHAMNITORN — Portfolio UI (React)
          </p>
        </footer>
      </main>
    </div>
  );
}