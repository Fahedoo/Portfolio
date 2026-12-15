const PLATFORMS = [
  {
    key: "linkedin",
    href: "https://www.linkedin.com/in/fahed-ia/",
    label: "LinkedIn",
    sigle: "IN",
    external: true,
  },
  {
    key: "github",
    href: "https://github.com/Fahedoo",
    label: "GitHub",
    sigle: "GH",
    external: true,
  },
  {
    key: "mail",
    href: "mailto:fahedismaili32@gmail.com",
    label: "Contactez-moi !",
    sigle: "@",
    title: "Email",
  },
];

export default function ContactPlatforms() {
  return (
    <div className="platforms contact-platforms">
      {PLATFORMS.map((p) => (
        <a
          key={p.key}
          href={p.href}
          className={`platform platform--${p.key}`}
          title={p.title || p.label}
          {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <span className="platform-icon" aria-hidden="true">{p.sigle}</span>
          {p.label}
        </a>
      ))}
    </div>
  );
}
