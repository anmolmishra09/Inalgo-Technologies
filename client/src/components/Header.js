import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { navItems, legalLinks } from "./navConfig";
import "./Header.css";

const BASE_SITE_URL = "https://inalgotechnologies.vercel.app/";

function buildNavigationSchema(items) {
  const elements = [];
  let position = 1;

  for (const item of items) {
    if (item.path) {
      elements.push({
        "@type": "SiteNavigationElement",
        position: position++,
        name: item.label,
        url: `${BASE_SITE_URL}${item.path}`,
      });
    }

    if (Array.isArray(item.children)) {
      for (const child of item.children) {
        if (!child.path) continue;
        elements.push({
          "@type": "SiteNavigationElement",
          position: position++,
          name: child.label,
          ...(child.desc ? { description: child.desc } : {}),
          url: `${BASE_SITE_URL}${child.path}`,
        });
      }
    }
  }

  elements.push(
    {
      "@type": "SiteNavigationElement",
      position: position++,
      name: "Sign In",
      url: `${BASE_SITE_URL}/signin`,
    },
    {
      "@type": "SiteNavigationElement",
      position: position++,
      name: "Get a Quote",
      url: `${BASE_SITE_URL}/get-a-quote`,
    }
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_SITE_URL}/#organization`,
        name: "Inalgo Technologies Private Limited",
        alternateName: ["Inalgo Technologies", "Inalgo"],
        url: `${BASE_SITE_URL}/`,
      },
      ...elements,
    ],
  };
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const location = useLocation();
  const navRef = useRef(null);

  const navSchemaJson = useMemo(
    () => JSON.stringify(buildNavigationSchema(navItems || [])),
    []
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const toggleMobileAccordion = (label) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  // Check if current route matches item or any of its children
  const isItemActive = (item) => {
    if (item.path && location.pathname === item.path) return true;
    if (item.children) {
      return item.children.some((child) => location.pathname === child.path);
    }
    return false;
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  // Close menus and scroll to top on route change
  useEffect(() => {
    closeMenu();
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  // Handle Escape key & outside clicks
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: navSchemaJson }}
      />

      <header
        className="floating-header"
        ref={navRef}
        itemScope
        itemType="https://schema.org/WPHeader"
      >
        <nav
          className="floating-navbar"
          aria-label="Main navigation"
          itemScope
          itemType="https://schema.org/SiteNavigationElement"
        >
          {/* Logo */}
          <div className="navbar-brand">
            <Link
              to="/"
              onClick={closeMenu}
              aria-label="Inalgo Technologies home"
              aria-current={location.pathname === "/" ? "page" : undefined}
            >
              <Logo />
            </Link>
          </div>

          {/* Navigation Wrapper */}
          <div
            id="mobile-navigation"
            className={`nav-wrapper ${menuOpen ? "open" : ""}`}
          >
            {/* Mobile Drawer Header */}
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">Inalgo</span>

              {/* <button
                type="button"
                className="nav-close-btn"
                onClick={closeMenu}
                aria-label="Close navigation"
              >
                <span />
                <span />
              </button> */}
            </div>

            {/* Links */}
            <ul className="nav-menu">
              {navItems.map((item) => {
                const active = isItemActive(item);
                const hasChildren = Boolean(item.children?.length);
                const isDropdownOpen = activeDropdown === item.label;
                const isAccordionOpen = Boolean(mobileExpanded[item.label]);

                return (
                  <li
                    className={`nav-item ${hasChildren ? "has-dropdown" : ""} ${
                      isDropdownOpen ? "dropdown-open" : ""
                    }`}
                    key={item.label}
                    onMouseEnter={() =>
                      hasChildren && setActiveDropdown(item.label)
                    }
                    onMouseLeave={() => hasChildren && setActiveDropdown(null)}
                  >
                    {hasChildren ? (
                      <>
                        {/* Desktop Trigger & Mobile Accordion Button */}
                        <button
                          type="button"
                          className={`nav-link dropdown-trigger ${
                            active ? "active" : ""
                          }`}
                          aria-expanded={isDropdownOpen || isAccordionOpen}
                          onClick={() => {
                            setActiveDropdown(
                              isDropdownOpen ? null : item.label
                            );
                            toggleMobileAccordion(item.label);
                          }}
                        >
                          <span>{item.label}</span>
                          <svg
                            className={`chevron-icon ${
                              isAccordionOpen ? "rotated" : ""
                            }`}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>

                        {/* Dropdown / Mobile Submenu */}
                        <div
                          className={`dropdown-panel ${
                            isAccordionOpen ? "mobile-expanded" : ""
                          }`}
                        >
                          <ul className="dropdown-list">
                            {item.children.map((subItem) => {
                              const isSubActive =
                                location.pathname === subItem.path;
                              return (
                                <li key={subItem.path}>
                                  <Link
                                    to={subItem.path}
                                    className={`dropdown-link ${
                                      isSubActive ? "active" : ""
                                    }`}
                                    onClick={closeMenu}
                                    aria-current={
                                      isSubActive ? "page" : undefined
                                    }
                                  >
                                    <div className="dropdown-link-text">
                                      <span className="dropdown-title">
                                        {subItem.label}
                                      </span>
                                      {subItem.desc && (
                                        <span className="dropdown-desc">
                                          {subItem.desc}
                                        </span>
                                      )}
                                    </div>
                                    <svg
                                      className="dropdown-arrow"
                                      viewBox="0 0 24 24"
                                      aria-hidden="true"
                                    >
                                      <path d="M7 17 17 7" />
                                      <path d="M7 7h10v10" />
                                    </svg>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className={`nav-link ${active ? "active" : ""}`}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                      >
                        <span>{item.label}</span>
                        <svg
                          className="mobile-arrow"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M9 18l6-6-6-6" />
                        </svg>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Mobile Footer CTA & Legal Quick Links */}
            <div className="mobile-menu-footer">
              <Link
                to="/get-a-quote"
                className="mobile-cta-btn"
                onClick={closeMenu}
                aria-current={
                  location.pathname === "/get-a-quote" ? "page" : undefined
                }
              >
                <span>Get a Quote</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>

              <div className="mobile-legal-links">
                {legalLinks.map((legal) => (
                  <Link
                    key={legal.path}
                    to={legal.path}
                    onClick={closeMenu}
                    className="mobile-legal-item"
                    aria-current={
                      location.pathname === legal.path ? "page" : undefined
                    }
                  >
                    {legal.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Action Buttons */}
          <div className="navbar-actions">
            <Link
              to="/signin"
              className="signin-text-link"
              aria-current={location.pathname === "/signin" ? "page" : undefined}
            >
              Sign In
            </Link>

            <Link
              to="/get-a-quote"
              className="quote-btn"
              aria-current={
                location.pathname === "/get-a-quote" ? "page" : undefined
              }
            >
              <span>Get a Quote</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* Mobile Backdrop Overlay */}
      <div
        className={`menu-overlay ${menuOpen ? "visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </>
  );
}

export default Header;