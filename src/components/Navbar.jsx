
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBag, Menu } from "lucide-react";
import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-brand">
          <span className="brand-icon">W</span>
          <span>
            WebFlow<span className="brand-highlight">.</span>
            <small>TEMPLATES</small>
          </span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/templates">Templates</NavLink>
        </nav>

        <div className="navbar-actions">
          <button className="search-button" aria-label="Search">
            <Search size={19} />
          </button>

          <Link to="/login" className="login-link">
            Log in
          </Link>

          <Link to="/register" className="signup-button">
            Get Started
          </Link>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={24} />
        </button>

      </div>
    </header>
  );
}

export default Navbar;
