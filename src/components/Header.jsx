import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import Button from "./Button";

export default function Header() {
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <span className="utility-bar__message">Together for a healthier, more resilient world</span>
          <nav className="utility-bar__links" aria-label="Utility navigation">
            <NavLink className="utility-link utility-link--member" to="/member/login">Member space</NavLink>
            <NavLink className="utility-link utility-link--updates" to="/newsletter/subscribe">Get updates</NavLink>
            <NavLink className="utility-link utility-link--contact" to="/contact">
              Talk to us <span aria-hidden="true">→</span>
            </NavLink>
          </nav>
        </div>
      </div>
      <div className="container header-main">
        <Logo />
        <DesktopNav />
        <div className="header-actions">
          <Button to="/join" variant="secondary">Join</Button>
          <Button to="/donate">Donate</Button>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
