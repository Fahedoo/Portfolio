import { Link } from "react-router-dom";
import SectionLink from "./SectionLink";
import Signature from "./Signature";

export default function Footer() {
  return (
    <footer className="SiteFooter">
      <div className="Footer-inner">
        <div className="Footer-left">
          <Link to="/" className="Footer-signature" aria-label="Accueil">
            <Signature strokeWidth={8} aria-hidden="true" />
          </Link>
          <div className="Footer-identity">
            <p className="Footer-name">
              Fahed <strong>ISMAILI ALAOUI</strong>
            </p>
            <div className="Footer-badges">
              <span className="Footer-badge">Développeur full stack</span>
              <span className="Footer-badge">Web designer</span>
            </div>
          </div>
        </div>

        <nav className="Footer-navwrap" aria-label="Pied de page">
          <ul className="Footer-nav">
            <li><Link to="/">Accueil</Link></li>
            <li><SectionLink section="#projets">Projets</SectionLink></li>
            <li><SectionLink section="#apropos">À propos</SectionLink></li>
            <li><SectionLink section="#contact">Contact</SectionLink></li>
            <li><Link to="/mentions-legales">Mentions légales</Link></li>
          </ul>
        </nav>

        <p className="Footer-credits">
          © {new Date().getFullYear()} Fahed ISMAILI ALAOUI. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
