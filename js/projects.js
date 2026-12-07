// Section projets « terminal » : onglets ARIA verticaux (liste ls -la + aperçu).
// Sélection au clic/toucher et au clavier (flèches, Début, Fin).

const tabs = [...document.querySelectorAll('.term-list [role="tab"]')];
const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
const statusPath = document.querySelector(".status-path");
const statusCount = document.querySelector(".status-count");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const CHARS_PER_FRAME = 3;

let current = tabs.findIndex(tab => tab.getAttribute("aria-selected") === "true");
let typingFrame;

// Écrit la description caractère par caractère dans une copie superposée
// (le vrai texte reste en place, invisible, pour la mise en page et l'accessibilité).
function typeDescription(panel) {
    cancelAnimationFrame(typingFrame);
    const desc = panel.querySelector(".panel-desc");
    const source = desc.querySelector("p:not(.panel-typed)");
    desc.querySelector(".panel-typed")?.remove();
    source.classList.remove("is-typing");
    if (reduceMotion) return;

    const text = source.textContent.replace(/\s+/g, " ").trim();
    const typed = document.createElement("p");
    typed.className = "panel-typed";
    typed.setAttribute("aria-hidden", "true");
    desc.append(typed);
    source.classList.add("is-typing");

    let length = 0;
    const step = () => {
        length += CHARS_PER_FRAME;
        typed.textContent = text.slice(0, length);
        if (length < text.length) {
            typingFrame = requestAnimationFrame(step);
        } else {
            typed.remove();
            source.classList.remove("is-typing");
        }
    };
    typingFrame = requestAnimationFrame(step);
}

function select(index, { focus = false } = {}) {
    if (focus) tabs[index].focus();
    if (index === current) return;

    tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute("aria-selected", active);
        tab.tabIndex = active ? 0 : -1;
        panels[i].hidden = !active;
    });

    const panel = panels[index];
    panel.classList.remove("is-switching");
    void panel.offsetWidth; // relance l'animation
    panel.classList.add("is-switching");

    statusPath.textContent = `~/projets/${tabs[index].dataset.name}`;
    statusCount.textContent = `${index + 1}/${tabs.length}`;
    current = index;
    typeDescription(panel);
}

tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", e => {
        const moves = {
            ArrowDown: (index + 1) % tabs.length,
            ArrowUp: (index - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
        };
        if (e.key in moves) {
            e.preventDefault();
            select(moves[e.key], { focus: true });
        }
    });
});

// l'animation de l'image est la plus longue : on retire la classe quand elle se termine
panels.forEach(panel => panel.addEventListener("animationend", e => {
    if (e.animationName === "term-signal") panel.classList.remove("is-switching");
}));
