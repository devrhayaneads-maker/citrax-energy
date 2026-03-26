const flavors = [
  {
    badges: ["Sabor cítrico", "Refrescante", "Energia gelada"],
    title: "CITRAX<br>ENERGY",
    subtitle:
      "Energia cítrica intensa, refrescância marcante e um boost de atitude para destacar seu dia",
    infoTitle: "Boost cítrico",
    infoText: "Refrescância intensa com presença marcante",
    image: "img/lata.png",

    bg1: "#fff8e8",
    bg2: "#ffe37a",
    bg3: "#ffc933",
    secondary: "#f39c12",
    accent: "#e67e22",
    textDark: "#3a2a12",
    textSoft: "#6b5635",
    shadow: "rgba(186, 120, 0, 0.22)",

    glowMain: "rgba(255, 220, 95, 0.55)",
    glowSoft: "rgba(255, 255, 255, 0.08)",

    shape1a: "#ffd84d",
    shape1b: "#f39c12",
    shape2a: "#fff0b3",
    shape2b: "#f7c600",
    shape3a: "#ffd84d",
    shape3b: "#ffffff",

    neon1: "#ffd54a",
    neon2: "#ff9a1f",
    neon3: "#fff27a",

    canFilter:
      "drop-shadow(0 26px 28px rgba(80, 45, 0, 0.25)) drop-shadow(0 0 8px rgba(255, 196, 0, 0.15))",

    canFilterHover:
      "drop-shadow(0 30px 35px rgba(80, 45, 0, 0.28)) drop-shadow(0 0 14px rgba(255, 196, 0, 0.45)) drop-shadow(0 0 28px rgba(255, 170, 0, 0.35)) drop-shadow(0 0 42px rgba(255, 140, 0, 0.22))"
  },

  {
    badges: ["Berry energy", "Frutas vermelhas", "Impacto intenso"],
    title: "CITRAX<br>BERRY",
    subtitle:
      "Uma versão mais intensa e frutada, com visual forte e energia marcante para quem quer presença",
    infoTitle: "Berry attack",
    infoText: "Pegada frutada com energia vibrante",
    image: "img/lata.png",

    bg1: "#faf1ff",
    bg2: "#d9b8ff",
    bg3: "#a96cff",
    secondary: "#8e44ad",
    accent: "#6c2bd9",
    textDark: "#2f1446",
    textSoft: "#624a78",
    shadow: "rgba(111, 60, 168, 0.22)",

    glowMain: "rgba(168, 104, 255, 0.48)",
    glowSoft: "rgba(255, 255, 255, 0.10)",

    shape1a: "#c78bff",
    shape1b: "#7d3cff",
    shape2a: "#f1ddff",
    shape2b: "#a96cff",
    shape3a: "#cf99ff",
    shape3b: "#ffffff",

    neon1: "#ff8fe7",
    neon2: "#9c5cff",
    neon3: "#72dcff",

    canFilter:
      "hue-rotate(215deg) saturate(1.28) drop-shadow(0 26px 28px rgba(50, 20, 90, 0.25)) drop-shadow(0 0 10px rgba(155, 80, 255, 0.18))",

    canFilterHover:
      "hue-rotate(215deg) saturate(1.35) drop-shadow(0 30px 35px rgba(50, 20, 90, 0.30)) drop-shadow(0 0 16px rgba(190, 120, 255, 0.45)) drop-shadow(0 0 30px rgba(130, 70, 255, 0.30))"
  },

  {
    badges: ["Tropical", "Sabor intenso", "Energia dourada"],
    title: "CITRAX<br>TROPICAL",
    subtitle:
      "Uma mistura tropical quente e vibrante, com presença forte e uma sensação de energia ensolarada",
    infoTitle: "Vibe tropical",
    infoText: "Clima quente com atitude energética",
    image: "img/lata.png",

    bg1: "#fff4dd",
    bg2: "#ffd27a",
    bg3: "#ff9f3c",
    secondary: "#ff8a00",
    accent: "#ff6a00",
    textDark: "#4a2400",
    textSoft: "#7a5127",
    shadow: "rgba(195, 98, 0, 0.22)",

    glowMain: "rgba(255, 166, 0, 0.50)",
    glowSoft: "rgba(255, 255, 255, 0.10)",

    shape1a: "#ffcb52",
    shape1b: "#ff7a00",
    shape2a: "#ffe6b5",
    shape2b: "#ff9a3d",
    shape3a: "#ffd467",
    shape3b: "#ffffff",

    neon1: "#ffd54f",
    neon2: "#ff7b54",
    neon3: "#ffef8a",

    canFilter:
      "hue-rotate(-18deg) saturate(1.18) drop-shadow(0 26px 28px rgba(90, 35, 0, 0.25)) drop-shadow(0 0 10px rgba(255, 153, 0, 0.18))",

    canFilterHover:
      "hue-rotate(-18deg) saturate(1.28) drop-shadow(0 30px 35px rgba(90, 35, 0, 0.30)) drop-shadow(0 0 16px rgba(255, 174, 0, 0.45)) drop-shadow(0 0 30px rgba(255, 119, 0, 0.30))"
  },

  {
    badges: ["Ice shock", "Gelado extremo", "Energia polar"],
    title: "CITRAX<br>ICE",
    subtitle:
      "Uma versão gelada e limpa, com visual mais frio e sensação de refrescância máxima",
    infoTitle: "Ice shock",
    infoText: "Explosão gelada com presença leve e forte",
    image: "img/lata.png",

    bg1: "#eefcff",
    bg2: "#bdeeff",
    bg3: "#7fd5ff",
    secondary: "#2eaee7",
    accent: "#0d8fd7",
    textDark: "#12354a",
    textSoft: "#49697d",
    shadow: "rgba(26, 123, 176, 0.20)",

    glowMain: "rgba(91, 220, 255, 0.48)",
    glowSoft: "rgba(255, 255, 255, 0.12)",

    shape1a: "#8ee7ff",
    shape1b: "#1bb5f5",
    shape2a: "#dff8ff",
    shape2b: "#72d8ff",
    shape3a: "#b7f0ff",
    shape3b: "#ffffff",

    neon1: "#7de8ff",
    neon2: "#34c8ff",
    neon3: "#d8ffff",

    canFilter:
      "hue-rotate(145deg) saturate(1.08) brightness(1.05) drop-shadow(0 26px 28px rgba(15, 60, 90, 0.22)) drop-shadow(0 0 10px rgba(80, 210, 255, 0.18))",

    canFilterHover:
      "hue-rotate(145deg) saturate(1.14) brightness(1.08) drop-shadow(0 30px 35px rgba(15, 60, 90, 0.26)) drop-shadow(0 0 16px rgba(110, 230, 255, 0.45)) drop-shadow(0 0 30px rgba(70, 190, 255, 0.28))"
  }
];

const root = document.documentElement;
const heroBadges = document.getElementById("heroBadges");
const heroTitle = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");
const infoTitle = document.getElementById("infoTitle");
const infoText = document.getElementById("infoText");
const canImage = document.getElementById("canImage");

const prevFlavor = document.getElementById("prevFlavor");
const nextFlavor = document.getElementById("nextFlavor");

const sideNumbers = document.querySelectorAll(".side-number");
const infoCard = document.querySelector(".floating-info");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = mainNav ? mainNav.querySelectorAll("a") : [];

let currentIndex = 0;
let canTapLocked = false;

function restartAnimation(element, className) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

function setRootVariable(name, value) {
  root.style.setProperty(name, value);
}

function updateActiveSideNumber(index) {
  sideNumbers.forEach((item, i) => {
    const isActive = i === index;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function applyTheme(flavor) {
  setRootVariable("--bg-1", flavor.bg1);
  setRootVariable("--bg-2", flavor.bg2);
  setRootVariable("--bg-3", flavor.bg3);
  setRootVariable("--secondary", flavor.secondary);
  setRootVariable("--accent", flavor.accent);
  setRootVariable("--text-dark", flavor.textDark);
  setRootVariable("--text-soft", flavor.textSoft);
  setRootVariable("--shadow", flavor.shadow);

  setRootVariable("--glow-main", flavor.glowMain);
  setRootVariable("--glow-soft", flavor.glowSoft);

  setRootVariable("--shape-1a", flavor.shape1a);
  setRootVariable("--shape-1b", flavor.shape1b);
  setRootVariable("--shape-2a", flavor.shape2a);
  setRootVariable("--shape-2b", flavor.shape2b);
  setRootVariable("--shape-3a", flavor.shape3a);
  setRootVariable("--shape-3b", flavor.shape3b);

  setRootVariable("--neon-1", flavor.neon1);
  setRootVariable("--neon-2", flavor.neon2);
  setRootVariable("--neon-3", flavor.neon3);

  setRootVariable("--can-filter", flavor.canFilter);
  setRootVariable("--can-filter-hover", flavor.canFilterHover);

  setRootVariable("--arrow-color", flavor.accent);
}

function renderFlavor(index) {
  currentIndex = index;
  const flavor = flavors[index];

  if (heroBadges) {
    heroBadges.innerHTML = flavor.badges
      .map((badge) => `<span class="badge">${badge}</span>`)
      .join("");
  }

  if (heroTitle) heroTitle.innerHTML = flavor.title;
  if (heroSubtitle) heroSubtitle.textContent = flavor.subtitle;
  if (infoTitle) infoTitle.textContent = flavor.infoTitle;
  if (infoText) infoText.textContent = flavor.infoText;

  if (canImage) {
    canImage.src = flavor.image;
    canImage.alt = `Lata do sabor ${flavor.title
      .replace("<br>", " ")
      .replace(/<[^>]*>/g, "")}`;
  }

  applyTheme(flavor);
  updateActiveSideNumber(index);

  restartAnimation(heroBadges, "swap-soft");
  restartAnimation(heroTitle, "swap-soft");
  restartAnimation(heroSubtitle, "swap-soft");
  restartAnimation(infoCard, "swap-soft");
  restartAnimation(canImage, "swap-can");
}

function goToFlavor(index) {
  if (index < 0) {
    index = flavors.length - 1;
  }

  if (index >= flavors.length) {
    index = 0;
  }

  renderFlavor(index);
}

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  menuToggle.classList.remove("active");
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

function toggleMenu() {
  if (!menuToggle || !mainNav) return;
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

function animateCanOnTap() {
  if (!canImage || canTapLocked) return;

  canTapLocked = true;
  restartAnimation(canImage, "swap-can");

  setTimeout(() => {
    canTapLocked = false;
  }, 450);
}

sideNumbers.forEach((item) => {
  const index = Number(item.dataset.index);

  item.setAttribute("aria-label", `Selecionar sabor ${index + 1}`);
  item.setAttribute("aria-pressed", index === 0 ? "true" : "false");

  item.addEventListener("mouseenter", () => {
    if (window.innerWidth > 1024) {
      renderFlavor(index);
    }
  });

  item.addEventListener("click", () => {
    renderFlavor(index);
  });

  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      renderFlavor(index);
    }
  });
});

if (prevFlavor) {
  prevFlavor.setAttribute("aria-label", "Sabor anterior");

  prevFlavor.addEventListener("click", () => {
    goToFlavor(currentIndex - 1);
  });
}

if (nextFlavor) {
  nextFlavor.setAttribute("aria-label", "Próximo sabor");

  nextFlavor.addEventListener("click", () => {
    goToFlavor(currentIndex + 1);
  });
}

if (canImage) {
  canImage.style.cursor = "pointer";

  canImage.addEventListener("click", animateCanOnTap);

  canImage.addEventListener(
    "touchstart",
    () => {
      animateCanOnTap();
    },
    { passive: true }
  );

  canImage.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      animateCanOnTap();
    }
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", toggleMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1024) {
        closeMenu();
      }
    });
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = mainNav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle && mainNav.classList.contains("open")) {
      closeMenu();
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 1024) {
        closeMenu();
      }
    },
    { passive: true }
  );
}

renderFlavor(0);

const canTapTarget = document.getElementById("canImage");

if (canTapTarget) {
  const replayCanTapAnimation = () => {
    canTapTarget.classList.remove("can-tap");
    void canTapTarget.offsetWidth;
    canTapTarget.classList.add("can-tap");
  };

  canTapTarget.addEventListener("click", replayCanTapAnimation);

  canTapTarget.addEventListener("pointerup", replayCanTapAnimation);

  canTapTarget.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      replayCanTapAnimation();
    }
  });
}

const footerSocialLinks = document.querySelectorAll(".footer-social a");

footerSocialLinks.forEach((link) => {
  const runTapAnimation = () => {
    link.classList.remove("tap-anim");
    void link.offsetWidth;
    link.classList.add("tap-anim");

    clearTimeout(link._tapTimer);
    link._tapTimer = setTimeout(() => {
      link.classList.remove("tap-anim");
    }, 450);
  };

  link.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      runTapAnimation();
    }
  });

  link.addEventListener("click", () => {
    runTapAnimation();
  });
});

const heroImage = document.querySelector(".hero-image");

let startX = 0;

if (heroImage) {

  heroImage.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  heroImage.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const distance = startX - endX;

    if (Math.abs(distance) < 40) return;

    if (distance > 0) {
      goToFlavor(currentIndex + 1);
    } else {
      goToFlavor(currentIndex - 1);
    }

    startX = 0;
  });
}