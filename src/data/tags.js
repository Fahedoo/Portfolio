// Palette unique des tags : `bgColorLight` sert aux tags des cartes projet ET
// à la liste « Compétences ». Texte et bordure sont toujours à l'encre (CSS).
const tags = [
    {
        label: "HTML",
        imgSrc: "https://img.icons8.com/color/48/html-5--v1.png",
        bgColorLight: "#ffd0b8",
        bgColorDark: "#e34c26",
        borderColorLight: "#ffaf94",
        borderColorDark: "#b23c17",
        textColorLight: "#d94320",
        textColorDark: "#fff",
        href: "https://developer.mozilla.org/fr/docs/Web/HTML"
    },
    {
        label: "CSS",
        imgSrc: "https://img.icons8.com/color/48/css3.png",
        bgColorLight: "#bfd8ff",
        bgColorDark: "#264de4",
        borderColorLight: "#91bfff",
        borderColorDark: "#1939a3",
        textColorLight: "#2348d1",
        textColorDark: "#fff",
        href: "https://developer.mozilla.org/fr/docs/Web/CSS"
    },
    {
        label: "JavaScript",
        imgSrc: "https://img.icons8.com/color/48/javascript--v1.png",
        bgColorLight: "#ffe27a",
        bgColorDark: "#f7df1e",
        borderColorLight: "#ffe68f",
        borderColorDark: "#bfa900",
        textColorLight: "#e6cc1a",
        textColorDark: "#222",
        href: "https://developer.mozilla.org/fr/docs/Web/JavaScript"
    },
    {
        label: "PHP",
        imgSrc: "https://img.icons8.com/officel/48/php-logo.png",
        bgColorLight: "#d6c9ff",
        bgColorDark: "#777bb3",
        borderColorLight: "#b3b3ff",
        borderColorDark: "#4f537b",
        textColorLight: "#6e6fa3",
        textColorDark: "#fff",
        href: "https://www.php.net/"
    },
    {
        label: "SQL",
        imgSrc: "https://img.icons8.com/color/48/mysql-logo.png",
        bgColorLight: "#7ce0ff",
        bgColorDark: "#00758f",
        borderColorLight: "#91d9e3",
        borderColorDark: "#00566b",
        textColorLight: "#006b7a",
        textColorDark: "#fff",
        href: "https://www.mysql.com/fr/"
    },
    {
        label: "React",
        imgSrc: "https://img.icons8.com/color/48/react-native.png",
        bgColorLight: "#a5f3fc",
        bgColorDark: "#61dafb",
        borderColorLight: "#91d9ff",
        borderColorDark: "#21a1c4",
        textColorLight: "#56c8e6",
        textColorDark: "#222",
        href: "https://react.dev/"
    },
    {
        label: "Python",
        imgSrc: "https://img.icons8.com/color/48/python--v1.png",
        bgColorLight: "#bfe3ff",
        bgColorDark: "#3776ab",
        borderColorLight: "#a3d6bf",
        borderColorDark: "#234567",
        textColorLight: "#2e6994",
        textColorDark: "#ffd43b",
        href: "https://www.python.org/"
    },
    {
        label: "CMS",
        imgSrc: "https://img.icons8.com/color/48/cms.png",
        bgColorLight: "#e9d5ff",
        bgColorDark: "#5a2db3",
        borderColorLight: "#d8bfff",
        borderColorDark: "#3f167a",
        textColorLight: "#6b3bbd",
        textColorDark: "#fff",
        href: "https://fr.wikipedia.org/wiki/Système_de_gestion_de_contenu"
    },
    {
        label: "Figma",
        imgSrc: "https://img.icons8.com/color/48/figma--v1.png",
        bgColorLight: "#f5d0fe",
        bgColorDark: "#a259ff",
        borderColorLight: "#c89aff",
        borderColorDark: "#6c1aff",
        textColorLight: "#9148e6",
        textColorDark: "#fff",
        href: "https://www.figma.com/"
    },
    {
        label: "Vidéo",
        imgSrc: "https://img.icons8.com/color/48/video.png",
        bgColorLight: "#ffd9a8",
        bgColorDark: "#ff6b00",
        borderColorLight: "#ffd6a3",
        borderColorDark: "#cc5200",
        textColorLight: "#b85c00",
        textColorDark: "#fff",
        href: "https://developer.mozilla.org/fr/docs/Web/HTML/Element/video"
    },
    {
        label: "Node.js",
        imgSrc: "https://img.icons8.com/color/48/nodejs.png",
        bgColorLight: "#b8f06a",
        bgColorDark: "#339933",
        borderColorLight: "#a8e0c0",
        borderColorDark: "#226622",
        textColorLight: "#2b7a2b",
        textColorDark: "#fff",
        href: "https://nodejs.org/"
    },
    {
        label: "Rust",
        imgSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
        bgColorLight: "#f3d3bd",
        bgColorDark: "#dea584",
        borderColorLight: "#e0c4b0",
        borderColorDark: "#b8734a",
        textColorLight: "#a15c38",
        textColorDark: "#1a1a1a",
        href: "https://www.rust-lang.org/"
    },
    {
        label: "Photo",
        imgSrc: "https://img.icons8.com/color/48/camera--v1.png",
        bgColorLight: "#dbe6f3",
        bgColorDark: "#4a6fa5",
        borderColorLight: "#c5d4e8",
        borderColorDark: "#345078",
        textColorLight: "#3d5a80",
        textColorDark: "#fff",
        href: "https://fr.wikipedia.org/wiki/Photographie"
    },
    {
        label: "Next.js",
        imgSrc: "https://img.icons8.com/fluent/48/nextjs.png",
        bgColorLight: "#e5e7eb",
        bgColorDark: "#000",
        borderColorLight: "#c4c4c4",
        borderColorDark: "#333",
        textColorLight: "#111",
        textColorDark: "#fff",
        href: "https://nextjs.org/"
    },
    {
        label: "Tailwind CSS",
        imgSrc: "https://img.icons8.com/color/48/tailwindcss.png",
        bgColorLight: "#7ce0ff",
        bgColorDark: "#38bdf8",
        borderColorLight: "#a5e3fb",
        borderColorDark: "#0284c7",
        textColorLight: "#0e7490",
        textColorDark: "#082f49",
        href: "https://tailwindcss.com/"
    },
    {
        label: "Git",
        imgSrc: "https://img.icons8.com/color/48/git.png",
        bgColorLight: "#ffc9a8",
        bgColorDark: "#f05033",
        borderColorLight: "#1a1625",
        borderColorDark: "#b23c17",
        textColorLight: "#1a1625",
        textColorDark: "#fff",
        href: "https://git-scm.com/"
    },
    {
        label: "Notion",
        imgSrc: "https://img.icons8.com/color/48/notion.png",
        bgColorLight: "#f3f4f6",
        bgColorDark: "#37352f",
        borderColorLight: "#1a1625",
        borderColorDark: "#111",
        textColorLight: "#1a1625",
        textColorDark: "#fff",
        href: "https://www.notion.so/"
    },
    {
        label: "Vercel",
        imgSrc: "https://img.icons8.com/ios-filled/50/vercel.png",
        bgColorLight: "#e5e7eb",
        bgColorDark: "#000",
        borderColorLight: "#1a1625",
        borderColorDark: "#333",
        textColorLight: "#1a1625",
        textColorDark: "#fff",
        href: "https://vercel.com/"
    }
];

export default tags;