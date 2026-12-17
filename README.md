# Portfolio Fahed

Portfolio personnel créé avec React, Vite et déployé sur Vercel.

## Compte-rendu

C'est mon premier projet réalisé avec React, j'ai d'abord appris les bases de celui-ci sur Codédex avant de me jeter à l'eau avec pour compagnon Copilot. <br><br>
J'ai aussi eu l'occasion de toucher pour la première fois à Node.js, un environnement d'exécution permettant de réaliser des projets et y installer des "dependencies", des outils utiles au fonctionnement de ces projets : j'ai notamment eu recours à l'API EmailJS, et ai aussi dû l'installer avec NPM (Node Package Manager) dans les modules.<br><br>
Enfin, c'est le premier projet dans lequel j'ai pu avoir recours à Git. Il m'a valu quelques soucis, tant il était encore flou et pas assez maîtrisé pour moi (je pense notamment à une ancienne branche que j'ai essayé de déployer mais qui n'a pas fonctionné..),
mais j'ai pû petit à petit le comprendre un peu mieux. Ce coup-ci, l'IA m'a plus handicapé qu'aidé, car je me suis beaucoup reposé dessus pour les commandes Git et ne me chargeais que des commit. J'essaierai d'apprendre au moins les bases de cet outil, qui peut s'avérer très utile pour mieux "versionner" des projets.

## Futurs apports

Le site peut encore être perfectionné et je compte bien lui apporter des améliorations : je pense notamment à une animation de transition, ou à une amélioration du filtrage, qui va devenir indispensable avec tous les projets qui arrivent sur le portfolio.

## Technologies utilisées

- React
- Vite
- React Router
- EmailJS pour le formulaire de contact
- Fontsource pour les polices auto-hébergées
- Vercel pour le déploiement

## Configuration du projet

### Installation des dépendances

```bash
npm install
```

### Variables d'environnement

Créez un fichier `.env` à la racine du projet avec les clés suivantes :

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Un fichier `.env.example` est fourni comme modèle.

### Développement local

```bash
npm run dev
```

### Build pour production

```bash
npm run build
```

## Structure du projet

- `src/components/` - Composants réutilisables
- `src/pages/` - Pages de l'application
- `src/data/` - Données statiques (projets, tags)
- `public/` - Images, polices et fichiers servis tels quels (CV, visuels de projets, portraits)

## Design

Direction artistique « Internet d'hier, projets d'aujourd'hui » (Frutiger Aero / Y2K, version propre et lisible) :

- **Polices** auto-hébergées via `@fontsource` : Bricolage Grotesque (titres), Nunito (texte, boutons), Chakra Petch (tags et badges), Silkscreen (barres de fenêtre et petits labels pixel, toujours en majuscules).
- **Palette** : encre `#1a1625`, papier `#faf9fc` à grille de points, violets (`#7c3aed`, hero `#9364d7 → #8352ca`) et accents pop rose / ciel / jaune — tous les tokens sont dans `:root` (`src/index.css`).
- **Principes** : contours encre 2 px, ombres dures décalées sans flou, boutons « jelly », blocs en fenêtres d'OS (`CONTACT.EXE`, `PROJET.EXE`), étiquettes en police pixel ; animations légères (`transform`/`opacity`) et respect de `prefers-reduced-motion`.
- **Motif léopard** : tuile en miroir `public/DA/leopard-tile.webp` qui coulisse lentement vers le haut dans `.spa-hero-pattern` (hero, voilé de violet foncé) et `.bento-cta-pattern` (carte Disponibilité) ; figé si `prefers-reduced-motion`.
- **Points d'accroche pour la suite** : conteneur `.hero-portrait` pour la photo détourée, keyframes `tw` / `fl` prêtes pour les stickers.

## Responsivité

Mobile-first, vérifié à 390, 768 et 1440 px :

- Titres fluides via `clamp()`, images et vidéos fluides (`max-width: 100%`).
- Sous 768 px : navigation du hero remplacée par un menu burger (`MENU.EXE`), boutons empilés, sections en une colonne.
- Projets : 1 colonne en mobile, 2 en tablette, 3 dès 1024 px ; toutes les cartes ont la même hauteur.
- À propos et Contact passent sur plusieurs colonnes à partir de 900 px.

## Contact

Pour toute question ou suggestion, utilisez le formulaire de contact sur le site.
