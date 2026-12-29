import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Compass, ArrowRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <div className="brand-icon">
            <Compass size={21} />
          </div>

          <div className="brand-text">
            <strong>HERITAGE</strong>
            <span>VIDARBHA</span>
          </div>
        </Link>

        <nav className={`nav-menu ${menuOpen ? "show" : ""}`}>
          <NavLink to="/" end className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink
            to="/explore"
            className={navClass}
            onClick={closeMenu}
          >
            Explore
          </NavLink>

          <NavLink
            to="/districts"
            className={navClass}
            onClick={closeMenu}
          >
            Districts
          </NavLink>

          
<NavLink
  to="/login"
  className={navClass}
  onClick={closeMenu}
>
  Admin Login
</NavLink>


          <Link
            to="/explore"
            className="nav-mobile-button"
            onClick={closeMenu}
          >
            Explore Places
            <ArrowRight size={16} />
          </Link>
        </nav>

        <Link to="/explore" className="nav-cta">
          Explore Places
          <ArrowRight size={16} />
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;