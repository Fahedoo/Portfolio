import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SectionLink from "../components/SectionLink";
import { scrollToSection, prefersReducedMotion } from "../utils/scrollToSection";
import SiteNav from "../components/SiteNav";
import AboutBento from "../components/AboutBento";
import ProjetsList from "../components/ProjetsList";
import ContactForm from "../components/ContactForm";
import ContactPlatforms from "../components/ContactPlatforms";
import Footer from "../components/Footer";
import Signature from "../components/Signature";
import Window from "../components/Window";
import useReveal from "../utils/useReveal";

const PREVIEW_COUNT = 3;

const NAV_LINKS = [
  { section: "#projets", name: "Projets" },
  { section: "#apropos", name: "À propos" },
  { section: "#contact", name: "Contact" },
];

export default function Accueil() {
  const location = useLocation();
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);
  const [navVisible, setNavVisible] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useReveal();

  useEffect(() => {
    const scrollTo = location.state?.scrollTo;
    if (scrollTo) {
      requestAnimationFrame(() => {
        scrollToSection(`#${scrollTo}`);
      });
      navigate(location.pathname, { replace: true, state: null });
      return;
    }

    if (!location.hash) return;
    requestAnimationFrame(() => {
      scrollToSection(location.hash);
      navigate(location.pathname, { replace: true, state: null });
    });
  }, [location.hash, location.state, location.pathname, navigate]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const pastHero = !entry.isIntersecting;
        setNavVisible(pastHero);
        setShowBackTop(pastHero);
      },
      { threshold: 0.15 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Menu burger (mobile) : Escape, clic extérieur, focus sur le 1er lien
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (menuRef.current?.contains(e.target) || burgerRef.current?.contains(e.target)) return;
      setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    menuRef.current?.querySelector("a")?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  const closeMenuOnLink = (e) => {
    if (e.target.closest("a")) setMenuOpen(false);
  };

  return (
    <div className="Accueil Accueil-spa">
      <header className="spa-hero" ref={heroRef}>
        {/* Calque réservé au futur motif léopard */}
        <div className="spa-hero-pattern" aria-hidden="true" />

        <div className="hero-topbar">
          <a
            href="/"
            className="hero-signature"
            aria-label="Fahed ISMAILI ALAOUI — retour en haut"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            <Signature strokeWidth={8} aria-hidden="true" />
          </a>

          <nav className="hero-nav" aria-label="Navigation principale">
            <ul className="hero-nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.section}>
                  <SectionLink section={link.section}>{link.name}</SectionLink>
                </li>
              ))}
            </ul>
            <SectionLink section="#contact" className="btn btn--m btn--jelly btn--on-violet hero-topbar-cta">
              Me contacter
            </SectionLink>
          </nav>

          <button
            ref={burgerRef}
            type="button"
            className="hero-burger"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="hero-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <div ref={menuRef} className="hero-menu-wrap">
            <Window id="hero-menu" title="MENU.EXE" className="hero-menu" hidden={!menuOpen}>
              <nav aria-label="Menu mobile" onClick={closeMenuOnLink}>
                <ul className="hero-menu-links">
                  {NAV_LINKS.map((link) => (
                    <li key={link.section}>
                      <SectionLink section={link.section}>{link.name}</SectionLink>
                    </li>
                  ))}
                </ul>
                <SectionLink section="#contact" className="btn btn--m btn--jelly hero-menu-cta">
                  Me contacter
                </SectionLink>
              </nav>
            </Window>
          </div>
        </div>

        <div className="spa-hero-content">
          <p className="status-pill hero-status">
            <span className="status-dot" aria-hidden="true" />
            <span className="hero-status-long">
              En recherche de stage, alterné possible · dès maintenant
            </span>
            <span className="hero-status-short">
              Stage (alterné possible) · dès maintenant
            </span>
          </p>
          <h1 className="hero-name">
            <span>Fahed</span> <span>Ismaili Alaoui</span>
          </h1>
          <p className="hero-role">Développeur Fullstack</p>
          <p className="hero-intro">
            Jeune dev curieux, nourri d'Internet d'hier, qui livre des projets
            propres d'aujourd'hui.
          </p>
          <div className="hero-actions">
            <SectionLink section="#projets" className="btn btn--jelly btn--on-violet hero-cta--primary">
              Voir mes projets
            </SectionLink>
            <SectionLink section="#apropos" className="btn btn--white hero-cta--secondary">
              Qui suis-je ?
            </SectionLink>
          </div>
        </div>

        <div className="hero-portrait">
          {/* TODO : PNG détouré (contour blanc façon sticker + ombre dure) */}
        </div>
      </header>

      <nav
        className={`spa-sticky-nav${navVisible ? " is-visible" : ""}`}
        aria-label="Navigation rapide"
        aria-hidden={!navVisible}
        inert={!navVisible}
      >
        <div className="nav-pill">
          {NAV_LINKS.map((link) => (
            <SiteNav key={link.section} section={link.section} name={link.name} />
          ))}
        </div>
      </nav>

      <section id="projets" className="spa-section spa-projects">
        <h2 data-reveal>Projets à la une</h2>
        <ProjetsList limit={PREVIEW_COUNT} showFilters={false} />
        <div className="spa-voir-plus-wrap">
          <Link to="/projets" className="btn btn--jelly spa-voir-plus">
            Voir tous les projets
          </Link>
        </div>
      </section>

      <section id="apropos" className="spa-section spa-about">
        <h2 data-reveal>À propos de moi</h2>
        <AboutBento />
      </section>

      <section id="contact" className="spa-contact">
        <div className="spa-section spa-contact-inner">
          <h2 data-reveal>Contact</h2>
          <div className="contact-container">
            <div className="contact-container-form" data-reveal>
              <ContactForm />
            </div>
            <div className="contact-container-platforms" data-reveal>
              <ContactPlatforms />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <button
        type="button"
        className={`back-to-top${showBackTop ? " is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Retour en haut"
        tabIndex={showBackTop ? 0 : -1}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          viewBox="0 0 256 256"
          aria-hidden="true"
        >
          <path d="M208.49,152.49l-72-72a12,12,0,0,0-17,0l-72,72a12,12,0,0,0,17,17L128,105l63.51,64.52a12,12,0,0,0,17-17Z" />
        </svg>
      </button>
    </div>
  );
}
