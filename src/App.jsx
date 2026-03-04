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
      role: "Freelance Developer",
      period: "2023 — Present",
      desc: "พัฒนาและปรับปรุงส่วนติดต่อผู้ใช้สำหรับเว็บแอปพลิเคชันโดยใช้ React.js ทำงานร่วมกับทีมออกแบบ UX/UI เพื่อสร้างประสบการณ์ผู้ใช้ที่น่าประทับใจ",
    },
    {
      role: "Front-End Intern",
      period: "2023 — Nov 2026",
      desc: "ช่วยปรับปรุงการเข้าถึง (Accessibility) ของเว็บไซต์ให้สอดคล้องกับมาตรฐาน WCAGทำงานร่วมกับทีมแบ็กเอนด์เพื่อเชื่อมต่อ API"}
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
                            <a className="iconBtn" href="#" aria-label="Linkedin">
                              <FaLinkedin size={20} />
                            </a>
                            <a className="iconBtn" href="#" aria-label="Github">
                              <FaGithub size={20}/>
                            </a>
                          </div>
                        </div>
                      </div>
            
                      <div className="hero__right">
                        <div className="portraitCard">
                          <img
                            className="portraitCard__img"
                            src={profileImg}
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
                src={profile01Img}
                alt="profile"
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
 <div className="about__mini">
                <div className="pill">HTML </div>
                <div className="pill">CSS</div>
                <div className="pill">JAVASCRIPT</div>
                <div className="pill">FLUTTER</div>
                 <div className="pill">DART </div>
                <div className="pill">loT</div>
                <div className="pill">REACT</div>
                <div className="pill">DATABASE</div>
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
            © {new Date().getFullYear()} Created by SAU-Dev-Team
          </p>
        </footer>
      </main>
    </div>
  );
}