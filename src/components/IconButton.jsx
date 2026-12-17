// Tag compétence : lien externe + infobulle. Fond = bgColorLight (src/data/tags.js).
export default function IconButton({ href, imgSrc, label, bgColorLight, tooltip }) {
  return (
    <a
      href={href}
      className="IconButton"
      data-tooltip={tooltip || label}
      title={tooltip || label}
      style={bgColorLight ? { "--tag-bg": bgColorLight } : undefined}
    >
      {imgSrc && (
        <img src={imgSrc} alt="" width={16} height={16} loading="lazy" decoding="async" />
      )}
      <span>{label}</span>
    </a>
  );
}
