const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  navLinks.classList.toggle("is-open", open);
});

navLinks.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navLinks.classList.remove("is-open");
});

const gitTabs = [...document.querySelectorAll(".workflow-tab")];
const gitPanel = document.querySelector("#git-tab-panel");
const gitPaths = {
  main: document.querySelector("#git-main-path"),
  feature: document.querySelector("#git-feature-path"),
  review: document.querySelector("#git-review-path")
};
const gitPanelTitle = document.querySelector("#git-panel-title");
const gitPanelCopy = document.querySelector("#git-panel-copy");

const gitDetails = {
  branching: {
    title: "Cada linha tem um propósito.",
    copy: "Git Flow e branches organizadas ajudam a isolar mudanças, manter o foco e integrar o trabalho com previsibilidade."
  },
  history: {
    title: "Um histórico que conta a história certa.",
    copy: "Rebase e Interactive Rebase organizam a sequência de mudanças. Resolução consciente de conflitos preserva o contexto e favorece um histórico linear."
  },
  collaboration: {
    title: "Colaboração com qualidade.",
    copy: "Conventional Commits, Pull Requests e Code Review criam um processo compartilhado para discutir decisões e revisar mudanças com clareza."
  },
  release: {
    title: "Da integração à release, com contexto.",
    copy: "Versionamento consistente conecta as mudanças ao que chega às pessoas e facilita acompanhar a evolução do software."
  }
};
const highlightedPaths = {
  branching: ["feature"],
  history: ["main", "feature"],
  collaboration: ["review"],
  release: ["main"]
};

function selectGitTab(tab, focus = false) {
  const detail = gitDetails[tab.dataset.gitStep];
  gitTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    if (active && focus) item.focus();
  });
  gitPanel.setAttribute("aria-labelledby", tab.id);
  gitPanelTitle.textContent = detail.title;
  gitPanelCopy.textContent = detail.copy;
  Object.entries(gitPaths).forEach(([name, path]) => {
    path.classList.toggle("is-highlighted", highlightedPaths[tab.dataset.gitStep].includes(name));
  });
}

gitTabs.forEach((tab, index) => {
  tab.tabIndex = index === 0 ? 0 : -1;
  tab.addEventListener("click", () => selectGitTab(tab));
  tab.addEventListener("keydown", (event) => {
    let targetIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") targetIndex = (index + 1) % gitTabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") targetIndex = (index - 1 + gitTabs.length) % gitTabs.length;
    else if (event.key === "Home") targetIndex = 0;
    else if (event.key === "End") targetIndex = gitTabs.length - 1;
    else return;
    event.preventDefault();
    selectGitTab(gitTabs[targetIndex], true);
  });
});

const progressBar = document.querySelector(".page-progress span");
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const revealTargets = document.querySelectorAll(".section-heading, .about-prose, .about-map, .role-card, .tech-card, .git-experience, .leadership-card, .project-card, .differentiator-list");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
