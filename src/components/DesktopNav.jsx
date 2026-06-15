import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainLinks } from "../data/routes";

export default function DesktopNav() {
  const [openMenu, setOpenMenu] = useState(null);
  const { pathname } = useLocation();

  const isCurrentSection = (item) => {
    if (item.path === "/") return pathname === "/";
    return pathname === item.path || pathname.startsWith(`${item.path}/`);
  };

  return (
    <nav className="desktop-nav" aria-label="Primary navigation" onMouseLeave={() => setOpenMenu(null)}>
      <div className="desktop-nav__rail">
        {mainLinks.map((item) => (
          <div className="desktop-nav__item" key={item.label}>
            {item.children ? (
              <>
                <button
                  className={`desktop-nav__trigger ${isCurrentSection(item) ? "is-current" : ""}`}
                  type="button"
                  aria-expanded={openMenu === item.label}
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  onMouseEnter={() => setOpenMenu(item.label)}
                >
                  <span>{item.label}</span>
                  <span className="nav-chevron" aria-hidden="true">⌄</span>
                </button>
                {openMenu === item.label && (
                  <div className="dropdown">
                    <div className="dropdown__intro">
                      <span className="dropdown__eyebrow">Explore ID Alliance</span>
                      <strong>{item.label}</strong>
                      <p>{item.children[0].description}</p>
                      <Link to={item.path} onClick={() => setOpenMenu(null)}>
                        View {item.label.toLowerCase()} overview <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    <div className="dropdown__content">
                      <span className="dropdown__label">In this section</span>
                      <div className="dropdown__links">
                        {item.children.slice(1).map((child) => (
                          <NavLink key={child.path} to={child.path} onClick={() => setOpenMenu(null)}>
                            <span>{child.title}</span>
                            <span aria-hidden="true">→</span>
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <NavLink className="desktop-nav__link" to={item.path}>{item.label}</NavLink>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
