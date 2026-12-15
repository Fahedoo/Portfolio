import { useEffect } from "react";

/**
 * Apparition au scroll (une seule fois) des éléments `[data-reveal]`.
 * L'état masqué n'est appliqué en CSS que si `html.js` est présent
 * (ajouté dans index.html), donc rien n'est caché si le JS échoue.
 * Les éléments d'une même rangée (`[data-reveal-group]`) sont décalés de 60 ms.
 */
export default function useReveal(deps = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]:not(.is-revealed)"));
    if (!els.length) return;

    // Décalage de 60 ms entre les blocs d'une même rangée
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      Array.from(group.querySelectorAll(":scope > [data-reveal]")).forEach((el, i) => {
        el.style.setProperty("--reveal-delay", `${i * 60}ms`);
      });
    });

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
