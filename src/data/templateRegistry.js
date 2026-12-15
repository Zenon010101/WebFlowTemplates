export const templateRegistry = [
  {
    id: "developer-portfolio",
    name: "Developer Portfolio",
    category: "Portfolio",
    price: 0,
    description: "A modern portfolio for developers and designers.",

    html: `
      <header class="navbar">
        <a class="logo" href="#">Alex<span>.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section class="hero" id="home">
          <span class="eyebrow">HELLO, I'M ALEX</span>
          <h1>Building digital<br><span>experiences.</span></h1>
          <p>
            I'm a creative developer passionate about
            building beautiful and functional websites.
          </p>
          <a href="#projects" class="hero-button">Explore my work →</a>
        </section>

        <section class="about" id="about">
          <span class="eyebrow">ABOUT ME</span>
          <h2>Turning ideas into reality.</h2>
          <p>
            I create modern digital experiences with
            thoughtful design and clean code.
          </p>
        </section>

        <section class="projects" id="projects">
          <span class="eyebrow">MY WORK</span>
          <h2>Featured Projects</h2>

          <div class="project-grid">
            <article class="project-card">
              <div class="project-image">01</div>
              <h3>Creative Portfolio</h3>
              <p>Personal website design</p>
            </article>

            <article class="project-card">
              <div class="project-image">02</div>
              <h3>Dashboard UI</h3>
              <p>Web application interface</p>
            </article>

            <article class="project-card">
              <div class="project-image">03</div>
              <h3>E-commerce</h3>
              <p>Online shopping experience</p>
            </article>
          </div>
        </section>

        <section class="contact" id="contact">
          <span class="eyebrow">LET'S CONNECT</span>
          <h2>Have a project in mind?</h2>
          <a href="mailto:hello@example.com" class="hero-button">
            Get in touch →
          </a>
        </section>
      </main>

      <footer>
        © 2026 Alex. All rights reserved.
      </footer>
    `,

    css: `
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      html {
        scroll-behavior: smooth;
      }

      body {
        background: #101018;
        color: #ffffff;
        font-family: Arial, sans-serif;
      }

      .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 25px 9%;
        border-bottom: 1px solid #292936;
      }

      .logo {
        font-size: 25px;
        font-weight: 800;
        color: white;
        text-decoration: none;
      }

      .logo span, .hero h1 span {
        color: #a78bfa;
      }

      nav {
        display: flex;
        gap: 30px;
      }

      nav a {
        color: #aaaab9;
        text-decoration: none;
        font-size: 13px;
      }

      .hero {
        padding: 130px 12%;
        min-height: 550px;
        background:
          radial-gradient(
            ellipse at 75% 40%,
            #42217c,
            transparent 45%
          );
      }

      .eyebrow {
        color: #a78bfa;
        font-size: 11px;
        letter-spacing: 3px;
        font-weight: bold;
      }

      .hero h1 {
        font-size: clamp(45px, 7vw, 82px);
        margin: 25px 0;
        line-height: 1.05;
      }

      .hero p, .about p {
        max-width: 480px;
        color: #aaaab9;
        line-height: 1.8;
        margin-bottom: 30px;
      }

      .hero-button {
        display: inline-block;
        background: #8b5cf6;
        padding: 14px 22px;
        border-radius: 8px;
        color: white;
        text-decoration: none;
        font-size: 13px;
        font-weight: bold;
      }

      .about, .projects, .contact {
        padding: 90px 12%;
      }

      .about h2, .projects h2, .contact h2 {
        font-size: 35px;
        margin: 20px 0;
      }

      .project-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        margin-top: 35px;
      }

      .project-card {
        background: #1b1b29;
        padding: 15px;
        border-radius: 12px;
      }

      .project-image {
        height: 150px;
        display: grid;
        place-items: center;
        background: linear-gradient(135deg, #39236d, #8b5cf6);
        border-radius: 8px;
        font-size: 35px;
        font-weight: bold;
        margin-bottom: 20px;
      }

      .project-card h3 {
        margin-bottom: 8px;
      }

      .project-card p {
        color: #aaaab9;
        font-size: 12px;
      }

      .contact {
        background: #191326;
      }

      footer {
        padding: 30px;
        text-align: center;
        color: #88889a;
        border-top: 1px solid #292936;
        font-size: 12px;
      }

      @media (max-width: 650px) {
        .navbar {
          flex-direction: column;
          gap: 20px;
        }

        nav {
          flex-wrap: wrap;
          justify-content: center;
          gap: 15px;
        }

        .hero {
          padding: 90px 8%;
        }

        .project-grid {
          grid-template-columns: 1fr;
        }
      }
    `,

    js: `
      console.log("Developer Portfolio loaded!");

      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
          const target = document.querySelector(link.getAttribute("href"));

          if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
          }
        });
      });
    `,
  },
];
