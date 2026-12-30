
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Cpu,
  Code2, CircuitBoard, Play, Download, MapPin, Phone,
  ChevronRight, Wifi, Activity
} from "lucide-react";

type Project = {
  number: string;
  title: string;
  category: string;
  summary: string;
  tech: string[];
  points: string[];
  video: string;
  github: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    number: "01",
    title: "ESP32-Based Drone Flight Controller",
    category: "EMBEDDED SYSTEMS / IOT",
    summary:
      "A custom ESP32 flight-control platform combining real-time sensor processing, motor output control and wireless command transmission.",
    tech: ["ESP32", "C++", "MPU6050", "I²C", "Wi-Fi", "PCB Design"],
    points: [
      "Implemented custom C++ flight-controller firmware with ESC motor output at 500 Hz.",
      "Tracked 6-axis orientation every 4 ms using custom I²C drivers for the MPU6050.",
      "Built an ESP32 Wi-Fi transmitter and receiver for wireless control up to 50 metres."
    ],
    video: "/videos/drone-demo.mp4",
    github: "https://github.com/Dhiraj316",
    featured: true
  },
  {
    number: "02",
    title: "Accident Detection and Rescue System",
    category: "IOT / EMBEDDED SYSTEMS / AI",
    summary:
      "An intelligent vehicle-safety prototype designed to detect crash events and trigger emergency notifications.",
    tech: ["ESP32", "Embedded C", "MPU6050", "GPS", "IoT", "Random Forest"],
    points: [
      "Designed an ESP32 and MPU6050-based crash detection system with a reported detection time of 200 ms.",
      "Automated GPS-based emergency alerts in under 8 seconds.",
      "Integrated a Random Forest model to filter sensor spikes, with a reported accuracy of 94%."
    ],
    video: "",
    github: "https://github.com/Dhiraj316"
  },
  {
    number: "03",
    title: "Health Monitoring for Alzheimer's Patients",
    category: "HEALTHCARE TECHNOLOGY / IOT",
    summary:
      "A connected patient-monitoring prototype integrating vital-sign sensors, fall detection and emergency notifications.",
    tech: ["ESP32", "MAX30100", "ADXL345", "DHT11", "GPS", "IoT"],
    points: [
      "Interfaced MAX30100, ADXL345, DHT11 and GPS modules with one ESP32.",
      "Implemented fall detection with a reported accuracy of 92%.",
      "Delivered emergency alerts to a password-protected web dashboard with medicine reminders."
    ],
    video: "/videos/health-demo.mp4",
    github: "https://github.com/Dhiraj316"
  }
];

const skills = [
  {
    title: "Programming",
    items: ["Embedded C", "C++"],
    icon: Code2
  },
  {
    title: "Embedded Platforms",
    items: ["ESP32", "Microcontrollers", "Sensor Interfacing"],
    icon: Cpu
  },
  {
    title: "IoT & Connectivity",
    items: ["IoT Development", "Wireless Communication", "Connected Devices"],
    icon: Wifi
  },
  {
    title: "Protocols",
    items: ["I²C", "UART", "SPI", "CAN"],
    icon: Wifi
  },
  {
    title: "Real-Time Systems",
    items: ["FreeRTOS", "Multitasking", "Flight Control"],
    icon: Activity
  },
  {
    title: "Tools & Hardware",
    items: ["Arduino IDE", "STM32CubeIDE", "KiCad", "PCB Design"],
    icon: CircuitBoard
  }
];

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types and deletes one phrase after another
function Typing({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const done = !deleting && text === word;
    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex(index + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, done ? 1400 : deleting ? 35 : 75);
    return () => clearTimeout(timer);
  }, [text, index, deleting, words]);

  return <p className="typing">&gt; {text}<span className="caret">_</span></p>;
}

const roles = ["writing ESP32 firmware", "reading sensors over I²C", "designing PCBs", "building IoT devices"];

// Moving dots joined by lines, behind the hero
function Network() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || still()) return;
    let frame = 0;
    const dots = Array.from({ length: 45 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0008, vy: (Math.random() - 0.5) * 0.0008
    }));

    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#63e3ed";
      ctx.strokeStyle = "#63e3ed";
      dots.forEach((d, i) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > 1) d.vx *= -1;
        if (d.y < 0 || d.y > 1) d.vy *= -1;
        ctx.globalAlpha = 0.6;
        ctx.fillRect(d.x * w - 1.5, d.y * h - 1.5, 3, 3);
        dots.slice(i + 1).forEach(o => {
          const gap = Math.hypot((d.x - o.x) * w, (d.y - o.y) * h);
          if (gap > 130) return;
          ctx.globalAlpha = (1 - gap / 130) * 0.25;
          ctx.beginPath();
          ctx.moveTo(d.x * w, d.y * h);
          ctx.lineTo(o.x * w, o.y * h);
          ctx.stroke();
        });
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} className="network" aria-hidden="true" />;
}

// Counts from 0 up to the value when it scrolls into view
function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!ref.current || still()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        setValue(to * p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return <span ref={ref} className="count">{value.toFixed(decimals)}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  // Scroll progress, active menu link and reveal-on-scroll
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--progress", String(max > 0 ? window.scrollY / max : 0)
      );
      let current = "home";
      document.querySelectorAll<HTMLElement>("main section[id]").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.4) current = el.id;
      });
      setActiveSection(current);
    };

    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.setAttribute("data-reveal", "in");
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(
      ".section-heading, .fact, .skill-card, .project-card, .education-item, .cert-row"
    ).forEach(el => {
      el.setAttribute("data-reveal", "");
      observer.observe(el);
    });

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Card spotlight and hero parallax follow the mouse
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as Element;
      const card = target.closest<HTMLElement>(".skill-card, .project-card, .contact-message");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const root = document.documentElement.style;
      root.setProperty("--px", String(e.clientX / window.innerWidth - 0.5));
      root.setProperty("--py", String(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // 3D tilt on project cards and ripple on button clicks
  useEffect(() => {
    if (still()) return;
    const cards = document.querySelectorAll<HTMLElement>(".project-card");
    const tilt = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1200px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    };
    const reset = (e: PointerEvent) => {
      (e.currentTarget as HTMLElement).style.transform = "";
    };
    const ripple = (e: MouseEvent) => {
      const button = (e.target as Element).closest<HTMLElement>(".button");
      if (!button) return;
      const r = button.getBoundingClientRect();
      const dot = document.createElement("i");
      dot.className = "ripple";
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      button.appendChild(dot);
      setTimeout(() => dot.remove(), 600);
    };
    cards.forEach(c => {
      c.addEventListener("pointermove", tilt);
      c.addEventListener("pointerleave", reset);
    });
    document.addEventListener("click", ripple);
    return () => {
      cards.forEach(c => {
        c.removeEventListener("pointermove", tilt);
        c.removeEventListener("pointerleave", reset);
      });
      document.removeEventListener("click", ripple);
    };
  }, []);

  // Close the video with the Esc key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navItems = [
    "About",
    "Skills",
    "Projects",
    "Education",
    "Contact"
  ];

  return (
    <>
      <header className="site-header">
        <div className="scroll-progress" aria-hidden="true"></div>
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">DT</span>
          <span>
            DHIRAJ<span className="brand-dot">.</span>
          </span>
        </a>

        <button
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={activeSection === item.toLowerCase() ? "active" : ""}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a
            className="nav-contact"
            href="#contact"
            onClick={closeMenu}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero section-wrap" id="home">
          <div className="hero-grid"></div>
          <Network />

          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot"></span>
              OPEN TO INTERNSHIP & ENGINEERING OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              Dhiraj<br />
              <span>Tribhuvan.</span>
            </h1>

            <h2>
              Embedded Systems <i>&</i>
              <br />
              IoT Engineer
            </h2>

            <Typing words={roles} />

            <p className="hero-description">
              I build intelligent embedded systems, explore
              connected technologies, and bring hardware and
              software together to solve real-world engineering
              problems.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-ghost"
                href="/Resume_All.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={16} /> View resume
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Dhiraj316"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/dhiraj-tribhuvan/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} /> LinkedIn
              </a>

              <a href="mailto:dhirajtribhuvan38@gmail.com">
                <Mail size={18} /> Email
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="visual-core">
              <Cpu size={76} strokeWidth={1.1} />
              <span>
                EMBEDDED
                <br />
                ENGINEERING
              </span>
            </div>

            <div className="float-card float-card-top">
              <span className="mini-label">FOCUS AREA</span>
              <strong>EMBEDDED &amp; IoT</strong>
              <Wifi size={19} />
            </div>

            <div className="float-card float-card-bottom">
              <span className="mini-label">PLATFORM</span>
              <strong>ESP32 / MCU</strong>
              <Activity size={19} />
            </div>

            <div className="visual-cross cross-a">+</div>
            <div className="visual-cross cross-b">+</div>
          </div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* INTRO STRIP */}

        <section className="intro-strip">
          <div><span>01</span> EMBEDDED SYSTEMS</div>
          <div><span>02</span> IOT DEVELOPMENT</div>
          <div><span>03</span> FIRMWARE DEVELOPMENT</div>
          <div><span>04</span> WIRELESS CONNECTIVITY</div>
        </section>

        {/* ABOUT */}

        <section className="section section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT</p>
            <h2>
              Engineering ideas
              <br />
              <span>into reality.</span>
            </h2>
          </div>

          <div className="about-layout">
            <div className="about-lead">
              <p className="large-copy">
                I'm an Electronics & Telecommunication Engineering
                student driven by curiosity about how intelligent
                hardware works.
              </p>

              <p>
                I enjoy designing and developing hardware-software
                integrated solutions. My hands-on work includes
                ESP32 and STM32, sensor integration, wireless
                communication, real-time systems and embedded firmware.
              </p>

              <p>
                I'm continuously learning and looking for
                opportunities to contribute to embedded products,
                IoT platforms and connected devices.
              </p>
            </div>

            <div className="about-facts">
              <div className="fact">
                <span>EDUCATION</span>
                <strong>B.Tech, E&TC</strong>
                <small>R.C. Patel Institute of Technology</small>
              </div>

              <div className="fact">
                <span>GRADUATION</span>
                <strong>2027</strong>
                <small></small>
              </div>

              <div className="fact">
                <span>CGPA</span>
                <strong><CountUp to={8.02} decimals={2} /> / 10</strong>
                <small>Current academic record</small>
              </div>

              <div className="fact">
                <span>INTEREST</span>
                <strong>Embedded & IoT</strong>
                <small>Firmware / Connectivity / Control</small>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section
          className="section section-wrap skills-section"
          id="skills"
        >
          <div className="section-heading">
            <p className="eyebrow">02 / CAPABILITIES</p>
            <h2>
              Tools of the
              <br />
              <span>trade.</span>
            </h2>
            <p className="heading-note">
              Technologies and concepts I use to turn ideas
              into working prototypes.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map(({ title, items, icon: Icon }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-top">
                  <span>0{index + 1}</span>
                  <Icon size={23} />
                </div>

                <h3>{title}</h3>

                <div className="skill-tags">
                  {items.map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section projects-section" id="projects">
          <div className="section-wrap">
            <div className="projects-heading">
              <div className="section-heading">
                <p className="eyebrow">03 / SELECTED WORK</p>
                <h2>
                  Built, tested,
                  <br />
                  <span>and learned.</span>
                </h2>
              </div>

              <p className="heading-note">
                A selection of engineering projects focused on
                embedded intelligence, connected systems and
                practical problem solving.
              </p>
            </div>

            {projects.map(project => (
              <article
                className={
                  project.featured
                    ? "project-card project-featured"
                    : "project-card"
                }
                key={project.number}
              >
                <div
                  className={`project-visual project-visual-${project.number}`}
                >
                  <img
                    className="project-photo"
                    src={
                      project.number === "01"
                        ? "/images/drone-project.jpg"
                        : project.number === "02"
                        ? "/images/accident-project.jpg"
                        : "/images/health-project.jpg"
                    }
                    alt={`${project.title} project`}
                  />

                  <div className="project-visual-grid"></div>

                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>

                  <span className="project-visual-caption">
                    {project.number === "01"
                      ? "FLIGHT CONTROL SYSTEM"
                      : project.number === "02"
                      ? "INTELLIGENT SAFETY"
                      : "CONNECTED HEALTH"}
                  </span>
                </div>

                <div className="project-content">
                  <p className="eyebrow">{project.category}</p>

                  <h3>{project.title}</h3>

                  <p className="project-summary">
                    {project.summary}
                  </p>

                  <ul>
                    {project.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="project-tech">
                    {project.tech.map(t => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.video ? (
                      <button
                        className="button button-primary"
                        onClick={() =>
                          setActiveVideo(project.video)
                        }
                      >
                        <Play size={15} fill="currentColor" />
                        Watch demo
                      </button>
                    ) : (
                      <span className="project-status">
                        <Activity size={15} />
                        Prototype showcase
                      </span>
                    )}

                    <a
                      className="text-link"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}

            <p className="video-note">
              Working demonstrations are available for selected
              projects. Videos play directly inside this portfolio.
            </p>
          </div>
        </section>

        {/* EDUCATION */}

        <section className="section section-wrap" id="education">
          <div className="section-heading">
            <p className="eyebrow">04 / EDUCATION</p>
            <h2>
              Learning the
              <br />
              <span>foundations.</span>
            </h2>
          </div>

          <div className="education-list">
            <article className="education-item">
              <div className="education-year">2023 — 2027</div>
              <div>
                <h3>
                  B.Tech in Electronics and Telecommunication Engineering
                </h3>
                <p>R.C. Patel Institute of Technology, Shirpur</p>
                <span>CGPA: 8.02 / 10</span>
              </div>
            </article>

            <article className="education-item">
              <div className="education-year">2021 — 2023</div>
              <div>
                <h3>Higher Secondary Education (HSC)</h3>
                <p>P.S.G.V.P Junior College, Shahada</p>
                <span>Percentage: 80.67%</span>
              </div>
            </article>
          </div>

          <div className="certifications">
            <p className="eyebrow">
              CERTIFICATIONS & ACHIEVEMENTS
            </p>

            <div className="cert-row">
              <span>01</span>
              <p>
                Certified Embedded Systems Workshop —
                Architected multiple embedded systems.
              </p>
              <ChevronRight />
            </div>

            <div className="cert-row">
              <span>02</span>
              <p>
                Certification on Embedded for Beginners —
                NIELIT Calicut.
              </p>
              <ChevronRight />
            </div>

            <div className="cert-row">
              <span>03</span>
              <p>
                Developed 10+ hands-on embedded systems projects.
              </p>
              <ChevronRight />
            </div>
          </div>
        </section>

        {/* GITHUB */}

        <section className="github-band">
          <div className="section-wrap github-inner">
            <div>
              <p className="eyebrow">05 / CODE & COLLABORATION</p>
              <h2>
                Curious about
                <br />
                how it works?
              </h2>
              <p>
                Explore my code, experiments and engineering work
                on GitHub.
              </p>
            </div>

            <a
              className="button button-light"
              href="https://github.com/Dhiraj316"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} /> Visit GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* DIRECT CONTACT - NO FORM */}

        <section
          className="section section-wrap contact-section"
          id="contact"
        >
          <div className="section-heading">
            <p className="eyebrow">06 / GET IN TOUCH</p>
            <h2>
              Let's build
              <br />
              <span>something useful.</span>
            </h2>
            <p className="heading-note">
              Open to learning, engineering collaborations and
              relevant internship opportunities. Feel free to
              reach out directly.
            </p>
          </div>

          <div className="contact-layout contact-direct-layout">
            <div className="contact-details">
              <a href="mailto:dhirajtribhuvan38@gmail.com">
                <Mail />
                <span>
                  <small>EMAIL</small>
                  dhirajtribhuvan38@gmail.com
                </span>
                <ArrowUpRight />
              </a>

              <a href="tel:+918999273516">
                <Phone />
                <span>
                  <small>PHONE</small>
                  +91 89992 73516
                </span>
                <ArrowUpRight />
              </a>

              <div className="contact-location">
                <MapPin />
                <span>
                  <small>LOCATION</small>
                  Currently in Pune, Maharashtra
                </span>
              </div>

              <div className="contact-social">
                <a
                  href="https://github.com/Dhiraj316"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github />
                </a>

                <a
                  href="https://www.linkedin.com/in/dhiraj-tribhuvan/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>
              </div>
            </div>

            <div className="contact-message">
              <div className="contact-message-icon">
                <Mail size={34} />
              </div>

              <h3>Have an opportunity in mind?</h3>

              <p>
                Whether it's an embedded systems internship,
                IoT project collaboration or an engineering
                discussion, I'd be happy to connect.
              </p>

              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href="mailto:dhirajtribhuvan38@gmail.com?subject=Portfolio%20Enquiry"
                >
                  <Mail size={17} />
                  Email Me
                  <ArrowUpRight size={16} />
                </a>

                <a
                  className="button button-ghost"
                  href="tel:+918999273516"
                >
                  <Phone size={17} />
                  Call Me
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark">DT</span>
            <span>
              DHIRAJ<span className="brand-dot">.</span>
            </span>
          </a>

          <p>Embedded Systems & IoT Engineer</p>

          <span>
            © 2026 Dhiraj Tribhuvan. All rights reserved.
          </span>

          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>

      {/* VIDEO PLAYER */}

      {activeVideo && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Project demonstration video"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="video-modal-inner"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X />
            </button>

            <video
              controls
              autoPlay
              playsInline
              src={activeVideo}
            >
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
