import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            <div className="brand-icon">
              <Compass size={21} />
            </div>

            <div className="brand-text">
              <strong>HERITAGE</strong>
              <span>VIDARBHA</span>
            </div>
          </Link>

          <p>
            Discover the history, culture, nature and hidden
            treasures of Vidarbha.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>

          <Link to="/explore">
            All destinations
          </Link>

          <Link to="/districts">
            Districts
          </Link>

          <Link to="/explore?category=Forts">
            Forts
          </Link>

          <Link to="/explore?category=Wildlife">
            Wildlife
          </Link>
        </div>

        <div className="footer-column">
          <h4>Categories</h4>

          <Link to="/explore?category=Temples">
            Temples
          </Link>

          <Link to="/explore?category=Nature">
            Nature
          </Link>

          <Link to="/explore?category=Culture">
            Culture
          </Link>

          <Link to="/explore?category=Forts">
            Heritage
          </Link>
        </div>

        <div className="footer-column">
          <h4>Heritage</h4>

          <p>
            A digital platform created to make Vidarbha's
            heritage easier to discover.
          </p>
        </div>

      </div>

      <div className="footer-bottom container">
        <span>
          © 2026 Heritage Vidarbha
        </span>

        <span>
          Discover • Learn • Explore
        </span>
      </div>
    </footer>
  );
}

export default Footer;