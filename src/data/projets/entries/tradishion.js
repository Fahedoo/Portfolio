export default {
  slug: "tradishion",
  titre: "Tradishion",
  type: "universitaire",
  date: "Avril 2026",
  descriptionCourte:
    "Un réseau social multilingue pour partager les tenues traditionnelles et faire rayonner les cultures du monde.",
  tags: ["PHP", "SQL", "HTML", "CSS", "JavaScript"],
  miniature: "/projets/tradishion/tradishion_tn.png",
  images: [
    "/projets/tradishion/tradishion_tn.png",
    // "/projets/tradishion/tradishion_1.png", // Capture non confirmée dans le dépôt
  ],
  contexte: "Projet étudiant international",
  duree: "2 semaines",
  objectifs:
    "Créer un espace où chacun peut partager et découvrir les vêtements traditionnels du monde entier. Le projet met la diversité culturelle à l’honneur grâce à une plateforme sociale accessible en plusieurs langues.",
  accroche:
    "Découvrez Tradishion, le réseau social qui relie les cultures à travers le partage des tenues traditionnelles !",
  resume: [
    "Tradishion est une plateforme communautaire dédiée aux vêtements traditionnels. Elle invite ses membres à faire connaître leur héritage culturel et à découvrir celui des autres.",
    "Les utilisateurs peuvent créer leur profil, publier des contenus illustrés, explorer les publications et échanger avec la communauté grâce aux réactions, commentaires et demandes de connexion.",
    "La plateforme propose aussi une messagerie privée et des événements avec invitations et niveaux de visibilité différents.",
    "Développé en PHP autour d’une architecture MVC sur mesure, le projet s’appuie sur une base MySQL, du JavaScript côté interface et des fichiers JSON pour proposer quatre langues : français, anglais, vietnamien et albanais.",
  ],
  expertise: {
    titre: "Expertise projet & développement",
    items: [
      {
        titre: "Architecture MVC en PHP",
        texte:
          "Organisation du site autour d’un point d’entrée qui distribue les pages et d’un ensemble de vues spécialisées. Un autoloader maison charge les classes du projet.",
      },
      {
        titre: "Modèle de données relationnel",
        texte:
          "Conception d’une base MySQL structurée autour des utilisateurs, publications, médias, connexions, messages et événements, avec des relations adaptées aux fonctionnalités sociales.",
      },
      {
        titre: "Publications et découverte",
        texte:
          "Mise en place de contenus associés à des images ou vidéos, de catégories et hashtags, ainsi que de fonctionnalités pour explorer les publications, les aimer et les commenter.",
      },
      {
        titre: "Réseau et messagerie",
        texte:
          "Développement des demandes de connexion et des échanges privés. L’interface de chat charge les conversations et permet d’envoyer des messages avec des images.",
      },
      {
        titre: "Événements communautaires",
        texte:
          "Création d’événements avec gestion des participants, des invitations et des réponses, ainsi que des options de visibilité publique, partagée ou privée.",
      },
      {
        titre: "Interface multilingue",
        texte:
          "Gestion des traductions à partir de fichiers JSON en français, anglais, vietnamien et albanais, avec une interface HTML, CSS et JavaScript adaptée aux différents écrans.",
      },
    ],
  },
  lien: "https://tradishion.infinityfree.io/index.php?page=landing",
  lienRepo: "https://github.com/Fahedoo/Tradishion",
};
