// Bloc « fenêtre d'OS » : barre de titre en police pixel + contrôles décoratifs.
// `controls` permet de remplacer les contrôles (ex. vrai bouton de fermeture).
export default function Window({ title, controls, className = "", bodyClassName = "", children, ...props }) {
  return (
    <div className={`window${className ? ` ${className}` : ""}`} {...props}>
      <div className="window-bar">
        <span className="window-title">{title}</span>
        {controls ?? (
          <span className="window-controls" aria-hidden="true">
            <span>_</span>
            <span>□</span>
            <span>×</span>
          </span>
        )}
      </div>
      <div className={`window-body${bodyClassName ? ` ${bodyClassName}` : ""}`}>{children}</div>
    </div>
  );
}
