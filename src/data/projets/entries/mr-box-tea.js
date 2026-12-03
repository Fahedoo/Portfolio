export default {
  slug: "mr-box-tea",
  titre: "Site vitrine - Mr. Box Tea",
  type: "professionnel",
  date: "Juin 2026",
  descriptionCourte:
    "Un site vitrine pour un bubble tea parisien : carte, horaires et accès, pensés pour le mobile.",
  tags: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
  miniature: "/projets/mr-box-tea/mr-box-tea_tn.png",
  images: [
    "/projets/mr-box-tea/mr-box-tea_tn.png",
    // "/projets/mr-box-tea/mr-box-tea_1.png", // Capture non confirmée dans le dépôt
  ],
  contexte: "Stage professionnel",
  duree: "10 semaines",
  objectifs:
    "Donner à un salon de thé et bubble tea du 2e arrondissement de Paris une vitrine en ligne claire, qui présente la carte, l’adresse et les horaires avant la visite. Le site sert aussi de support juridique et de référencement local pour la boutique.",
  accroche:
    "Découvrez Mr. Box Tea, la vitrine en ligne d’un bubble tea installé Rue Poissonnière, au cœur de Paris !",
  resume: [
    "Mr. Box Tea est un site vitrine conçu pour un commerce réel : un salon de thé et bubble tea situé au 42 rue Poissonnière, à Paris 2e. Il ne prend ni commande ni paiement, ces étapes restant au comptoir ou sur Uber Eats.",
    "La page d’accueil enchaîne une présentation du concept, un aperçu de la carte, les informations pratiques (adresse, horaires 7j/7, accès métro) et une galerie photo de la boutique. Une page dédiée détaille la carte complète : catégories de boissons, tailles M et L, prix TTC, toppings et étapes de commande.",
    "Le site est développé avec Next.js et TypeScript, et son contenu (adresse, horaires, liens, carte) est centralisé dans des fichiers dédiés pour être modifiable sans toucher aux composants. Il intègre aussi les pages légales d’une boutique : mentions légales, CGV et politique de confidentialité.",
  ],
  expertise: {
    titre: "Expertise projet & développement",
    items: [
      {
        titre: "Architecture Next.js App Router",
        texte:
          "Organisation du site en routes et composants réutilisables avec Next.js 15, React 19 et TypeScript, pour une vitrine rapide et facile à maintenir.",
      },
      {
        titre: "Contenu centralisé",
        texte:
          "Les informations de la boutique (adresse, horaires, liens, valeurs) et la carte (catégories, prix, toppings) vivent dans des fichiers typés, qui alimentent à la fois les pages, les métadonnées et les données structurées.",
      },
      {
        titre: "SEO local et référencement",
        texte:
          "Métadonnées Open Graph et Twitter, URL canoniques, sitemap et robots générés, ainsi que des données JSON-LD (établissement et menu) pour faire apparaître la boutique dans les recherches locales. Un fichier llms.txt décrit aussi le site aux agents IA.",
      },
      {
        titre: "Carte Google Maps respectueuse de la vie privée",
        texte:
          "La carte n’est chargée qu’après un clic de l’utilisateur, avec une explication claire sur l’envoi de l’adresse IP à Google. Le site n’utilise ni mesure d’audience, ni pixel publicitaire, ni formulaire.",
      },
      {
        titre: "Conformité légale d’un commerce réel",
        texte:
          "Rédaction des pages de mentions légales, de CGV pour la vente en magasin et de politique de confidentialité, avec les informations obligatoires et le médiateur de la consommation.",
      },
      {
        titre: "Design responsive et accessibilité",
        texte:
          "Interface pensée mobile d’abord avec Tailwind CSS 4, polices Fredoka et Nunito optimisées par Next.js, images WebP/AVIF, lien d’évitement vers le contenu et respect de la préférence de réduction des animations.",
      },
    ],
  },
  lienRepo: "https://github.com/Fahedoo/MrBoxTea_Vitrine",
  lien: "https://mr-box-tea.vercel.app",
};
