import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { mainLinks, routeGroups, utilityLinks } from "../data/routes";
import Button from "./Button";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("nav-open", isOpen);
    return () => document.body.classList.remove("nav-open");
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const simpleLinks = mainLinks.filter((item) => !item.children);

  return (
    <div className="mobile-nav">
      <button className="mobile-nav__toggle" type="button" aria-expanded={isOpen} aria-label="Toggle navigation" onClick={() => setIsOpen(!isOpen)}>
        <span /><span /><span />
      </button>
      {isOpen && (
        <div className="mobile-nav__panel">
          <div className="mobile-nav__welcome">
            <span>Explore ID Alliance</span>
            <strong>Where would you like to go?</strong>
          </div>
          <nav aria-label="Mobile navigation">
            {simpleLinks.map((item) => <NavLink key={item.path} to={item.path} onClick={close}>{item.label}</NavLink>)}
            {routeGroups.map((group) => (
              <div className="mobile-accordion" key={group.label}>
                <button type="button" aria-expanded={expanded === group.label} onClick={() => setExpanded(expanded === group.label ? null : group.label)}>
                  {group.label}<span aria-hidden="true">{expanded === group.label ? "−" : "+"}</span>
                </button>
                {expanded === group.label && (
                  <div className="mobile-accordion__content">
                    {group.children.map((child) => <NavLink key={child.path} to={child.path} onClick={close}>{child.title}</NavLink>)}
                  </div>
                )}
              </div>
            ))}
            <NavLink to="/contact" onClick={close}>Contact</NavLink>
          </nav>
          <div className="mobile-nav__utility">
            <span>Member tools</span>
            <NavLink to="/member/login" onClick={close}>Member space</NavLink>
            <NavLink to="/newsletter/subscribe" onClick={close}>Get updates</NavLink>
          </div>
          <div className="mobile-nav__actions">
            <Button to={utilityLinks[0].path} variant="secondary" onClick={close}>Join</Button>
            <Button to={utilityLinks[2].path} onClick={close}>Donate</Button>
          </div>
        </div>
      )}
    </div>
  );
}
