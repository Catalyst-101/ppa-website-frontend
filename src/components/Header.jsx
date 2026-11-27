import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import { routes } from "../data/routes.js";
import { contactLinks } from "../data/contactLinks.js";
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaPhone, FaTiktok, FaWhatsapp } from "react-icons/fa";

const socialIcons = { Facebook: FaFacebookF, Instagram: FaInstagram, TikTok: FaTiktok, LinkedIn: FaLinkedinIn };
function Navigation({ onNavigate }) {
  const { pathname } = useLocation();
  return routes.map((route) => (
    <Link
      key={route.path}
      to={route.path}
      className="nav-link"
      aria-current={
        pathname === route.path ||
        (pathname === "/" && route.path === "/index.html")
          ? "page"
          : undefined
      }
      onClick={onNavigate}
    >
      {route.label}
    </Link>
  ));
}
export default function Header() {
  const { openVisit } = useSchool();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const closeMenu = () => setMenuOpen(false);
  useEffect(closeMenu, [location.pathname]);
  useEffect(() => {
    const media = matchMedia("(min-width:1280px)");
    const close = () => setMenuOpen(false);
    const outside = (e) => {
      if (!e.target.closest(".site-header")) close();
    };
    const key = (e) => {
      if (e.key === "Escape" && menuOpen) {
        close();
        document.getElementById("menu-toggle")?.focus();
      }
    };
    media.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      media.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [menuOpen]);
  return (
    <>
      <div className="contact-bar">
        <div className="wrap contact-bar-inner">
          <div className="contact-bar-details">
            <a href={contactLinks.phoneHref} aria-label={`Call ${contactLinks.phone}`}><FaPhone aria-hidden="true" /> <span>{contactLinks.phone}</span></a>
            <a href={contactLinks.whatsappTopbar} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${contactLinks.whatsappNumber}`}><FaWhatsapp aria-hidden="true" /> <span>{contactLinks.whatsappNumber}</span></a>
            <a href={contactLinks.emailHref} aria-label={`Email ${contactLinks.email}`}><FaEnvelope aria-hidden="true" /> <span>{contactLinks.email}</span></a>
          </div>
          <div className="contact-bar-actions">
            <div className="contact-bar-socials" aria-label="Social media">
              {contactLinks.socials.map(({ name, href }) => {
                const Icon = socialIcons[name];
                return <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Pen & Page Academia on ${name}`}><Icon aria-hidden="true" /></a>;
              })}
            </div>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap flex h-[88px] items-center justify-between gap-5">
          <Link
            to="/"
            className="school-logo"
            aria-label="Pen &amp; Page Academia home"
          >
            <img
              className="school-emblem"
              src="/assets/pen-page-academia-logo.svg"
              alt="Pen &amp; Page Academia emblem"
              width="96"
              height="76"
            />
            <span className="school-name">
              Pen &amp; Page<small>Academia</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Navigation onNavigate={closeMenu} />
          </nav>
          <button
            className="btn btn-flame header-visit"
            data-visit=""
            onClick={() => openVisit()}
          >
            Plan a visit
          </button>
          <button
            id="menu-toggle"
            className="menu-toggle"
            aria-controls="mobile-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
        <nav
          id="mobile-nav"
          className="mobile-menu"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          <Navigation onNavigate={closeMenu} />
          <button
            className="btn btn-flame mt-4 w-full"
            onClick={() => {
              closeMenu();
              openVisit();
            }}
          >
            Come say hello
          </button>
        </nav>
      </header>
    </>
  );
}
