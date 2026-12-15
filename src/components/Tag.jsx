// Tag projet : fond pastel issu de src/data/tags.js (bgColorLight),
// texte et bordure toujours à l'encre (cf. .tag dans index.css).
export default function Tag({ imgSrc, label, bgColorLight, className = "" }) {
  return (
    <span
      className={`tag${className ? ` ${className}` : ""}`}
      style={bgColorLight ? { "--tag-bg": bgColorLight } : undefined}
    >
      {imgSrc && (
        <img src={imgSrc} alt="" width={14} height={14} loading="lazy" decoding="async" />
      )}
      {label}
    </span>
  );
}
