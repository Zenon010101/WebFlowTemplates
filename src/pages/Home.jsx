
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <main className="home">

      <section className="hero">
        <div className="hero-content">

          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Discover your next creative idea</span>
          </div>

          <h1>
            HIGH QUALITY WEBFLOW TEMPLATES
            <br />
            <span>Made Simple.</span>
          </h1>

          <p>
            Discover professionally designed website templates
            that bring your ideas to life. Simple, modern, and
            ready for your next project.
          </p>

          <div className="hero-actions">
            <Link to="/templates" className="hero-primary">
              Explore Templates
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="hero-secondary">
              Learn More
            </Link>
          </div>

          <div className="hero-note">
            <span>✦</span>
            Beautiful templates. Endless possibilities.
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
