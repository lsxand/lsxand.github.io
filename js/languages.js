// Traduction FR <-> EN.
// Le français est écrit directement dans index.html ; l'anglais est dans `en` ci-dessous.
// Un élément traduit porte data-i18n="clé" (contenu HTML) et/ou
// data-i18n-alt / data-i18n-placeholder / data-i18n-aria-label="clé" (attribut). La même clé peut être
// utilisée sur plusieurs éléments (ex. nav mobile + nav desktop).

const en = {
    // Header / nav
    burger_alt: "Open menu",
    nav_home: "Home/",
    nav_about: "About/",
    nav_projects: "Projects/",
    nav_path: "Path/",
    nav_skills: "Skills/",

    // Hero
    h1: "Future Engineer <br> DevOps/Cloud | AI",
    intro_paragraph: "<span class=\"green\">Curious</span>, versatile and <span class=\"green\">passionate</span> about new technologies, I enjoy learning, experimenting and taking on <span class=\"green\">new challenges</span>. As a Pre-MSc student at Epitech, I put real enthusiasm into my projects and particularly value the richness of teamwork.",
    contact_btn_paragraph: "A project, an idea, an opportunity? <a href=\"#contact\" class=\"cyan neon-cyan contact-btn\" id=\"contact-me-btn\">contact me!</a>",
    cv_download: "Download my CV",
    alt_title: "# Work-study search",
    alt_status_key: "status",
    alt_status: "open to offers",
    alt_start_key: "start",
    alt_start: "January 2027",
    alt_field_key: "field",
    alt_field: "DevOps · Cloud · Development",
    alt_duration_key: "duration",
    alt_duration: "<strong class=\"alt-big\">33</strong> months",
    alt_rhythm_key: "schedule",
    alt_rhythm: "2 weeks at school / 4 weeks in the company",
    alt_school: "school",
    alt_company: "company",

    // About
    title_about: "About_me/",
    portrait_alt: "Portrait of Lucas Sand",
    title_goal_exe: "professional_goal.exe",
    professional_goal_paragraph: "Passionate about computing, new technologies and programming, I earned the professional certification of Web and Mobile Web Developer at IMTS in Dinard, which gave me solid technical foundations and allowed me to develop my skills through various hands-on projects. Currently enrolled in the Pre-MSc program at Epitech, I want to deepen this knowledge, explore new technologies and broaden my skills across the different fields of computing. Curious and versatile, I have also had the opportunity to work in several sectors, including catering, sales and software development. These varied experiences have strengthened my interpersonal skills, my team spirit and my adaptability, qualities I now put to use in my projects and my professional growth.",

    // Projects
    h2_projects: "Projects/",
    projects_label: "Projects",
    status_hint: "↑↓ navigate",
    see_project: "./See the project -&gt;",
    job_board_alt: "Preview of the job_board project",
    job_board_meta: "// school project · Epitech",
    job_board_link: "See the Job Board project (new tab)",
    job_board_card_paragraph: "Development of a recruitment platform allowing candidates to browse job offers and apply to them. Project carried out as part of the Epitech curriculum.",
    oummakids_alt: "Preview of the oummakids project",
    oummakids_meta: "// internship · back-end development",
    oummakids_link: "See the Oummakids project (new tab)",
    oummakids_card_paragraph: "Design and development of a REST API for Oummakids, a babysitting platform, during a back-end development internship. The application notably includes a payment system and instant messaging.",
    vet_alt: "Preview of the vet_emergency project",
    vet_meta: "// client · showcase website",
    vet_link: "See the Vet Emergency project (new tab)",
    vet_card_paragraph: "Creation of a showcase website for an emergency veterinarian, at their request, to grow their online presence.",
    realms_end_alt: "Preview of the Realm's End Survivor project",
    realms_end_meta: "// school project · Epitech",
    realms_end_link: "See the Realm's End Survivor project (new tab)",
    realms_end_card_paragraph: "Top-down 2D survival game set in a dark fantasy world: the player faces ever-growing waves of enemies, with a boss every 5 waves. Built in Java with libGDX and Box2D; enemies navigate around obstacles using a flow field. Project carried out as part of the Epitech curriculum.",
    popeye_alt: "Preview of the Popeye project",
    popeye_meta: "// school project · Epitech · DevOps",
    popeye_link: "See the Popeye project (new tab)",
    popeye_card_paragraph: "Containerization of a microservices poll application: voting (Python/Flask), worker (Java) and live results (Node.js/Express), connected through Redis and PostgreSQL. Multi-stage Docker images, orchestration with Docker Compose (dev and prod), healthchecks and isolated networks. DevOps project carried out as part of the Epitech curriculum.",

    // Path
    h2_path: "Path/",
    h3_education: "Education",
    epitech_2026_2029: "Pre-MSc, leading to the Information Systems Architect certification (Bac+5, master's level). A hands-on approach focused on real-world projects and autonomy.",
    imts_2024_2026: "Training in digital professions and award of the Web and Mobile Web Developer professional certification (DWWM) – RNCP level 5 (Bac+2).",
    man_2021_2022: "Upgrade course (MAN) in Hospitality and Catering: introduction to business management, institutional and restaurant cooking, and table service.",
    bac_2018_2021: "General Baccalaureate, majoring in Mathematics and NSI (Digital and Computer Sciences).",
    h3_experiences: "Experience",
    oummakids_exp_paragraph: "Back-end development, in pair programming, of a web platform connecting parents with babysitters, during an internship within a team of three developers, for a private client based in Paris.",
    lac_exp_paragraph: "Breakfast service in the dining room, preparing and restocking the buffet, welcoming and serving guests at their tables.",
    grappe_exp_paragraph: "Preparing dishes and condiments, operating high-temperature ovens, and cleaning work areas, equipment and kitchen utensils in compliance with health and safety rules.",
    versatile: "2023 - 2024 VARIOUS ROLES",
    versatile_exp_paragraph: "Temporary assignments in a variety of sectors: paper industry (3MA), food processing and retail (Cora, Super U), industrial production (Lisbeth), fast food (Burger King) and viticulture (grape harvest).",
    startloc_exp_paragraph: "Telephone prospecting, contract sales and personalized customer follow-up. Guidance and training on getting started with the Zoho software, to make it easier to use.",

    // Skills
    h2_skills: "Skills/",
    h3_soft_skills: "Soft_skills",
    soft_skills_relationnal: "People skills",
    soft_skills_open_mind: "Open-minded",
    soft_skills_curious: "Curious",
    soft_skills_learning_capacity: "Ability to learn",
    soft_skills_logic: "Logical",
    soft_skills_team_spirit: "Team spirit",
    h3_languages: "Languages",
    languages_french: "French - Native",
    languages_english: "English - B1",
    h3_stacks: "Technologies",
    h3_framework: "Frameworks &amp; DBMS",
    h3_tools: "Tools",
    mooc_cybersecurity: "ANSSI SecNumAcadémie Cybersecurity MOOC (100%)",

    // Contact / footer
    name_placeholder: "Full_name",
    message_placeholder: "Your_message",
    start_communication: "Start communication",
    location_footer: "Location",
    footer: "© 2026 Lucas Sand – All rights reserved",
};

const FLAGS = {
    fr: { src: "./assets/en_flag.svg", alt: "Switch to English" },
    en: { src: "./assets/fr_flag.svg", alt: "Passer en français" },
};
const ATTRIBUTES = ["alt", "placeholder", "aria-label"];

const flags = document.querySelectorAll(".lang-flag");
const textElements = document.querySelectorAll("[data-i18n]");
const attributeTargets = ATTRIBUTES.flatMap(attr =>
    [...document.querySelectorAll(`[data-i18n-${attr}]`)].map(el => ({
        el,
        attr,
        key: el.getAttribute(`data-i18n-${attr}`),
        fr: el.getAttribute(attr), // français d'origine, pour pouvoir y revenir
    }))
);

// Français d'origine du contenu, pour pouvoir y revenir.
const frText = new Map();
textElements.forEach(el => frText.set(el, el.innerHTML));

let currentLang = "fr";

function setLanguage(lang) {
    const isEn = lang === "en";

    // Une clé absente de `en` garde le texte français plutôt que d'afficher "undefined".
    textElements.forEach(el => {
        el.innerHTML = (isEn && en[el.dataset.i18n]) || frText.get(el);
    });

    attributeTargets.forEach(({ el, attr, key, fr }) => {
        el.setAttribute(attr, (isEn && en[key]) || fr);
    });

    flags.forEach(flag => {
        flag.src = FLAGS[lang].src;
        flag.alt = FLAGS[lang].alt;
    });

    document.documentElement.lang = lang;
    currentLang = lang;
}

function toggleLanguage() {
    setLanguage(currentLang === "fr" ? "en" : "fr");
}

flags.forEach(flag => {
    flag.addEventListener("click", toggleLanguage);
    flag.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleLanguage();
        }
    });
});
