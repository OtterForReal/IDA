import { Link } from "react-router-dom";
import Logo from "./Logo";
import { routeGroups } from "../data/routes";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo inverse />
          <p>A global alliance connecting people and ideas to accelerate equitable action against infectious diseases.</p>
          <Link className="footer-email" to="/contact">info@id-alliance.org</Link>
        </div>
        <div>
          <h2>Explore</h2>
          <Link to="/about">About us</Link>
          <Link to="/committees">Committees</Link>
          <Link to="/events">Events</Link>
          <Link to="/digital-resources">Digital resources</Link>
          <Link to="/journal">Journal</Link>
        </div>
        <div>
          <h2>Get involved</h2>
          <Link to="/join">Join the Alliance</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/donate">Donate</Link>
          <Link to="/newsletter/subscribe">Newsletter</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Member area</h2>
          {routeGroups.at(-1).children.slice(3, 8).map((item) => <Link key={item.path} to={item.path}>{item.title}</Link>)}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Infectious Disease Alliance</span>
        <div>
          <Link to="/legal/accessibility">Accessibility</Link>
          <Link to="/legal/disclaimer">Disclaimer</Link>
          <Link to="/legal/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
