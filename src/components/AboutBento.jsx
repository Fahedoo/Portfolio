import IconButton from "./IconButton";
import tagsLib from "../data/tags";

// Compétences : logo, lien et couleur viennent de src/data/tags.js (palette unique)
const skills = [
  { label: "HTML", tooltip: "Langage de structure" },
  { label: "CSS", tooltip: "Styles et mise en forme" },
  { label: "JavaScript", tooltip: "Logique front-end" },
  { label: "PHP", tooltip: "Back-end serveur" },
  { label: "SQL", tooltip: "Bases de données" },
  { label: "React", tooltip: "UI réactive" },
  { label: "Next.js", tooltip: "Framework React" },
  { label: "Tailwind CSS", tooltip: "Framework CSS utilitaire" },
  { label: "Vercel", tooltip: "Déploiement & hébergement" },
  { label: "Node.js", tooltip: "Runtime JavaScript" },
  { label: "Figma", tooltip: "Design d'interface" },
  { label: "Python", tooltip: "Scripts & data" },
  { label: "Git", tooltip: "Versioning & collaboration" },
  { label: "Notion", tooltip: "Organisation & docs" },
]
  .map((s) => {
    const tag = tagsLib.find((t) => t.label === s.label);
    return tag ? { ...s, href: tag.href, imgSrc: tag.imgSrc, bgColorLight: tag.bgColorLight } : null;
  })
  .filter(Boolean);

const passions = [
  { badge: "Photo / vidéo", color: "yellow", text: "Capturer des moments et exprimer ma créativité visuelle." },
  { badge: "Montage", color: "pink", text: "Montages dynamiques, notamment autour des mangas." },
  { badge: "Musique", color: "sky", text: "Piano et oreille musicale — toujours en progression !" },
];

export default function AboutBento() {
  return (
    <div className="about-grid">
      <div className="about-row about-row--intro" data-reveal-group>
        <article className="card card--block card--violet about-profile" data-reveal>
          <img
            src="/DA/fahed_pp.jpg"
            alt="Fahed ISMAILI ALAOUI"
            width="140"
            height="140"
            loading="lazy"
            decoding="async"
          />
          <h3 className="about-profile-name">Fahed ISMAILI ALAOUI</h3>
          <p className="about-profile-subtitle">Étudiant BUT MMI · Développeur Fullstack</p>
          <a
            href="/CV_Fahed-IA.pdf"
            download="CV_Fahed-IA.pdf"
            className="btn btn--m btn--jelly bento-cv-link"
          >
            Télécharger mon CV
          </a>
        </article>

        <article className="card card--block card--violet about-bio" data-reveal>
          <h3>Moi, c'est Fahed !</h3>
          <p>
            Depuis le plus jeune âge, j'ai baigné dans le <b>monde d'Internet</b> :
            jeux vidéo, vidéos YouTube, forums, memes… toute cette culture en ligne
            a façonné ma curiosité et ma façon de voir le numérique.
          </p>
          <p>
            Au fil du temps, consommer du contenu ne me suffisait plus : j'avais
            envie de <b>créer</b>, de comprendre ce qu'il y a derrière les écrans
            et de construire moi-même des expériences web.
          </p>
          <p>
            C'est en <b>BUT MMI</b> que j'ai trouvé ma voie principale dans le{" "}
            <b>développement</b> : résoudre des problèmes, allier code et
            créativité, et transformer des idées en projets concrets.
          </p>
        </article>
      </div>

      <div className="about-row about-row--skills" data-reveal-group>
        <article className="card card--block card--pink about-skills" data-reveal>
          <h4>Compétences</h4>
          <div className="about-skills-list">
            {skills.map((skill) => (
              <IconButton key={skill.label} {...skill} />
            ))}
          </div>
        </article>

        <article className="bento-cta" data-reveal>
          {/* Calque réservé au futur motif léopard */}
          <div className="bento-cta-pattern" aria-hidden="true" />
          <span className="bento-cta-label">Disponibilité</span>
          <p className="bento-cta-main">
            <span>Stage</span>
            <span>dès maintenant</span>
          </p>
          <p className="bento-cta-sub">Alternance possible</p>
        </article>
      </div>

      <article className="card card--block card--sky about-passions" data-reveal>
        <h4>Passions</h4>
        <div className="about-passions-grid">
          {passions.map((p) => (
            <div key={p.badge} className="about-passion">
              <span className={`badge badge--${p.color}`}>{p.badge}</span>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
