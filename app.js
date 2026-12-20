/* BPMEVENEMENTS : SPA inspirée du template Velvet Dark (Lovable)
 * Événements privés : mariages, anniversaires, cocktails, vins d'honneur.
 */

const CONTACT_EMAIL = "bpmevenements@gmail.com";
const CONTACT_PHONE = "+33 6 89 33 16 67";
const CONTACT_PHONE_HREF = "tel:+33689331667";

const PRESTATIONS = [
  {
    slug: "mariages",
    tag: "Mariage · Sur mesure",
    title: "Mariages",
    short: "De la cérémonie laïque au dernier morceau sur la piste, une ambiance pensée à votre image.",
    description:
      "Chaque mariage mérite une bande-son qui vous ressemble, sans cliché ni surcharge. BPMEVENEMENTS accompagne l'ensemble de votre journée : sonorisation discrète de la cérémonie laïque, fond musical élégant pour le vin d'honneur, gestion fluide des discours et montée en énergie jusqu'au bout de la nuit.",
    image: "assets/images/mariage-chateau.avif",
    gallery: [
      "assets/images/ceremonie-arche.avif",
      "assets/images/ceremonie-sous-bois.jpg",
      "assets/images/ceremonie-bulles.jpg",
      "assets/images/hero-soiree.jpg",
    ],
    points: [
      { title: "Cérémonie laïque", sub: "Sonorisation autonome, micros HF pour les vœux et lectures" },
      { title: "Vin d'honneur", sub: "Sélection lounge, soul, jazz ou acoustique en plein air" },
      { title: "Repas & animations", sub: "Coordination avec le traiteur, les témoins et vos surprises" },
      { title: "Soirée dansante", sub: "Programmation généraliste et raffinée, toutes générations" },
    ],
    formuleSlug: "mariage-integral",
  },
  {
    slug: "anniversaires",
    tag: "Fête privée · 18 à 80 ans",
    title: "Anniversaires & Soirées privées",
    short: "Une piste chaleureuse et intergénérationnelle pour célébrer vos proches en toute sérénité.",
    description:
      "Qu'il s'agisse d'un anniversaire marquant, d'un baptême, d'un départ à la retraite ou d'une fête de famille, l'objectif reste le même : réunir toutes les générations sur une programmation musicale choisie avec vous, avec un son propre et un éclairage soigné qui respecte le lieu.",
    image: "assets/images/soiree-poutres.jpg",
    gallery: [
      "assets/images/soiree-ambre.jpg",
      "assets/images/soiree-pierre.jpg",
      "assets/images/piste-danse.jpg",
      "assets/images/hero-soiree.jpg",
    ],
    points: [
      { title: "Playlist personnalisée", sub: "Vos morceaux indispensables et vos titres à éviter" },
      { title: "Ambiance conviviale", sub: "Transitions naturelles et lecture constante de la salle" },
      { title: "Matériel discret", sub: "Installation élégante adaptée aux maisons, salles et domaines" },
      { title: "Éclairage modulable", sub: "Teintes douces pour le dîner, dynamique maîtrisée ensuite" },
    ],
    formuleSlug: "anniversaire-prive",
  },
  {
    slug: "cocktails",
    tag: "Plein air · Lounge",
    title: "Cocktails & Vin d'honneur",
    short: "Un habillage sonore raffiné en terrasse, dans un jardin ou au bord d'une piscine.",
    description:
      "Le cocktail donne le ton de votre événement. Grâce à une régie compacte et élégante, BPMEVENEMENTS s'installe en intérieur comme en extérieur pour diffuser une ambiance nu-disco, deep chill, funk ou bossa nova au juste volume, afin de laisser vos invités échanger confortablement.",
    image: "assets/images/cocktail-terrasse.jpg",
    gallery: [
      "assets/images/cocktail-jardin.avif",
      "assets/images/cocktail-pays-basque.avif",
      "assets/images/ceremonie-soleil.jpg",
      "assets/images/duo-saxo.jpg",
    ],
    points: [
      { title: "Installation autonome", sub: "Idéal dans un parc, sur une terrasse ou un domaine viticole" },
      { title: "Volume maîtrisé", sub: "Une présence musicale agréable qui préserve les conversations" },
      { title: "Ambiance sur mesure", sub: "Sélection adaptée à l'heure et à l'esprit de votre réception" },
      { title: "Micro sans fil", sub: "Prise de parole claire pour les discours et remerciements" },
    ],
    formuleSlug: "ceremonie-cocktail",
  },
];

const FORMULES = [
  {
    slug: "ceremonie-cocktail",
    category: "Cocktail",
    title: "Cérémonie & Cocktail",
    price: "Sur devis",
    short: "Sonorisation extérieure ou intérieure pour votre cérémonie laïque et votre vin d'honneur.",
    description:
      "Une solution compacte et discrète conçue pour sublimer le début de journée sans encombrer votre lieu de réception. Comprend un point de diffusion élégant, un micro sans fil pour les prises de parole et une programmation sur mesure.",
    image: "assets/images/cocktail-jardin.avif",
    includes: [
      { title: "Rendez-vous préparatoire", sub: "Choix des entrées, musiques clés et ambiance souhaitée" },
      { title: "Sonorisation extérieure / intérieure", sub: "Diffusion homogène adaptée au nombre d'invités" },
      { title: "Micro sans fil", sub: "Pour l'officiant, les témoins et les discours" },
      { title: "Régie DJ discrète", sub: "Installation épurée intégrée à votre décor" },
    ],
  },
  {
    slug: "mariage-integral",
    category: "Mariage",
    title: "Mariage Intégral",
    price: "Sur devis",
    short: "Accompagnement complet du cocktail jusqu'au bout de la nuit avec son et lumières.",
    description:
      "La formule pensée pour les mariés qui souhaitent profiter pleinement sans se soucier de la technique ni du rythme, du premier verre jusqu'à la fin de soirée.",
    image: "assets/images/soiree-ambre.jpg",
    includes: [
      { title: "Préparation sur mesure", sub: "Échanges illimités, fiche déroulement et blacklist" },
      { title: "Cocktail + dîner + soirée dansante", sub: "Transition fluide entre chaque moment de la réception" },
      { title: "Système son professionnel", sub: "Son chaleureux et équilibré selon la taille de la salle" },
      { title: "Éclairage d'ambiance & piste", sub: "Totems discrets, projecteurs LED et ambiance feutrée" },
    ],
  },
  {
    slug: "anniversaire-prive",
    category: "Privé",
    title: "Anniversaire & Fête privée",
    price: "Sur devis",
    short: "Formule clé en main pour anniversaires, fêtes de famille et soirées à thème.",
    description:
      "Tout l'essentiel pour réussir votre soirée privée dans une salle des fêtes, un gîte, un domaine ou à domicile : une sonorisation adaptée à l'espace, des lumières valorisantes et une programmation qui fait danser toutes les générations.",
    image: "assets/images/soiree-pierre.jpg",
    includes: [
      { title: "Sélection musicale collaborative", sub: "Vos coups de cœur intégrés avec soin" },
      { title: "Régie DJ complète", sub: "Installation sobre, fiable et adaptée au lieu" },
      { title: "Éclairage de piste élégant", sub: "Rendu chaleureux et respectueux de votre décor" },
      { title: "Micro HF à disposition", sub: "Pour les discours, jeux ou animations familiales" },
    ],
  },
];

const FICHES_TECHNIQUES = [
  {
    slug: "regie-dj",
    category: "Son & Mix",
    title: "Régie DJ",
    short: "Contrôleurs Pioneer haut de gamme, système amplifié haute définition pour 100 à 350 personnes et régie cocktail dédiée.",
    description:
      "BPMEVENEMENTS utilise du matériel professionnel de qualité et aux normes. La régie DJ est composée de matériel Pioneer haut de gamme, accompagnée d'un système audio amplifié en haute définition pouvant sonoriser des prestations de 100 à 350 personnes.",
    image: "assets/images/platine-opus.jpg",
    groups: [
      {
        heading: "Régie DJ",
        items: [
          "1 Contrôleur autonome Pioneer Opus Quad",
          "1 Micro sans fil SHURE PGX SM58",
          "1 Casque Pioneer HDJ X7",
          "Divers fly cases et câblage",
        ],
      },
      {
        heading: "Système audio",
        items: [
          "4 Enceintes RCF Art 310A (350 Wrms son HD)",
          "1 Caisson de basses RCF ART 705AS (1200 Wrms son HD)",
          "2 Systèmes LINE ARRAY RCF Evox 8 (750 Wrms son HD)",
        ],
      },
      {
        heading: "Régie Cocktail",
        items: [
          "Contrôleur Pioneer XDJ RX3",
        ],
      },
    ],
  },
  {
    slug: "la-lumiere",
    category: "Éclairage LED",
    title: "La lumière",
    short: "Projecteurs et barres à LEDs pour réduire la consommation électrique et créer une ambiance maîtrisée.",
    description:
      "La lumière se compose principalement de projecteurs à LEDs permettant de réduire la consommation électrique et de respecter l'environnement, pilotés par une régie informatisée dédiée.",
    image: "assets/images/piste-danse.jpg",
    groups: [
      {
        heading: "Diffusion lumineuse",
        items: [
          "4 Projecteurs automatisés à LEDs CHAUVET Intim 200 (300 W restitués)",
          "2 PAR 64 LEDs",
          "2 Barres LEDs CHAUVET Colorbar SMD",
          "1 Machine à fumée Martin 850",
        ],
      },
      {
        heading: "Régie de contrôle",
        items: [
          "Régie informatisée CHAUVET XPRESS 1024 PRO",
          "1 Contrôleur MIDI Akai APC Mini",
          "1 Écran tactile",
        ],
      },
      {
        heading: "Pieds et pont",
        items: [
          "2 Totems MOBIL TRUSS Triangle en 2 m",
          "1 Pont MOBIL TRUSS jusqu'à 7 m",
          "2 Pieds élévateurs de 4 m",
        ],
      },
    ],
  },
  {
    slug: "options",
    category: "Sur mesure",
    title: "Options",
    short: "Décoration murale LEDs, parc micros, lasers, régie concert et éclairages scéniques pour événements d'envergure.",
    description:
      "Pour vos manifestations plus importantes, des options complémentaires sont à votre disposition, comme la décoration murale à LEDs qui crée une ambiance chic et chaleureuse pour les salles de mariages.",
    image: "assets/images/regie-scene.jpg",
    objectPos: "center 82%",
    groups: [
      {
        heading: "Décoration LEDs",
        items: [
          "6 à 8 projecteurs LEDs slim 56",
          "1 Contrôleur DMX",
          "Câblage DMX",
        ],
      },
      {
        heading: "Les micros",
        items: [
          "1 Micro HF Sennheiser Freeport 800 MHz",
          "1 Micro SHURE HF PGX 58",
          "1 Micro SHURE HF SM58",
          "1 Micro fil SHURE Beta 58",
        ],
      },
      {
        heading: "Les lasers",
        items: [
          "1 Laser vert 50 mW 24 figures",
          "1 Laser Flower rouge et vert",
          "1 Laser couleur 1 W",
        ],
      },
      {
        heading: "Régie concert",
        items: [
          "Table de mixage Yamaha 8 voies",
          "2 Micros SHURE BG green 3.1",
          "1 Micro HF Audiotechnica",
          "1 Lecteur de minidisk SONY MD 220 pro",
          "1 Reverb Alto",
          "2 Caissons de basses JBL 38 (2×800 W)",
          "2 Têtes de diffusion JBL longue portée (2×250 W)",
          "1 Ampli BST JMC 1200 (2×510 Wrms sous 4 ohms)",
        ],
      },
      {
        heading: "Lumières",
        items: [
          "16 Par 56 (16×300 W)",
          "2 Néons lumière noire à réflecteurs",
          "1 Contrôleur jeux d'orgue 4×1000 W CHEYEN",
          "2 Projecteurs de théâtre (2×1000 W)",
          "2 Projecteurs scéniques (2×500 W)",
          "4 Projecteurs scéniques (2×350 W)",
          "1 Poursuite changeur de couleur (1500 W)",
          "1 Pont Mobitrust 8 mètres",
          "2 Pieds en T",
          "1 Pont échelle de 3 mètres",
        ],
      },
    ],
  },
];

const PARTENAIRES = [
  { name: "1001 DJ", category: "Réseau DJ", url: "https://www.1001dj.com/", domain: "1001dj.com" },
  { name: "DEVAL", category: "Traiteur", url: "https://www.deval-traiteur.com/", domain: "deval-traiteur.com" },
  { name: "Château de la Ligne", category: "Lieu de réception", url: "https://www.chateaudelaligne.com/fr", domain: "chateaudelaligne.com" },
  { name: "Casino Miami Andernos", category: "Lieu & réception", url: "https://casino-andernos.partouche.com/", domain: "casino-andernos.partouche.com" },
  { name: "Le Théatro", category: "Partenaire lieu", url: "https://www.theatro-bordeaux.com/", domain: "theatro-bordeaux.com" },
  { name: "Central Sono", category: "Son & éclairage", url: "https://www.centralsono.com/", domain: "centralsono.com" },
  { name: "Pioneer DJ", category: "Équipement DJ", url: "https://www.pioneerdj.com/fr-fr/", domain: "pioneerdj.com" },
];

const GALERIE = [
  {
    slug: "ceremonie-sous-le-chene",
    category: "Mariage",
    location: "Domaine · Nouvelle-Aquitaine",
    title: "Cérémonie laïque face au château",
    description: "Sonorisation extérieure discrète installée à l'ombre d'un grand chêne pour les vœux des mariés.",
    image: "assets/images/mariage-chateau.avif",
  },
  {
    slug: "cocktail-terrasse-jardin",
    category: "Cocktail",
    location: "Bord de l'eau · Gironde",
    title: "Régie cocktail en terrasse",
    description: "Installation compacte avec vue sur le jardin pour accompagner le vin d'honneur au soleil couchant.",
    image: "assets/images/cocktail-jardin.avif",
  },
  {
    slug: "duo-dj-saxophone",
    category: "Live",
    location: "Vin d'honneur · Noir & Blanc",
    title: "Instants live en cocktail",
    description: "Une collaboration musicale pour donner du relief et de la chaleur à votre apéritif.",
    image: "assets/images/duo-saxo.jpg",
    objectPos: "center 12%",
  },
  {
    slug: "soiree-charpente-guirlandes",
    category: "Soirée",
    location: "Salle en bois · Gironde",
    title: "Piste sous guirlandes lumineuses",
    description: "Ambiance chaleureuse et intergénérationnelle sous une charpente éclairée aux tons dorés.",
    image: "assets/images/hero-soiree.jpg",
  },
  {
    slug: "ceremonie-arche-fleurie",
    category: "Mariage",
    location: "Parc arboré · Gironde",
    title: "Cérémonie sous l'arche fleurie",
    description: "Mise en son claire et naturelle pour permettre à chaque invité d'entendre chaque mot.",
    image: "assets/images/ceremonie-arche.avif",
  },
  {
    slug: "cocktail-pays-basque",
    category: "Cocktail",
    location: "Côte Basque · Nouvelle-Aquitaine",
    title: "Cocktail chic en plein air",
    description: "Habillage lounge élégant à l'ombre des arbres pour un mariage raffiné.",
    image: "assets/images/cocktail-pays-basque.avif",
  },
  {
    slug: "sortie-bulles-ceremonie",
    category: "Mariage",
    location: "Extérieur · Été",
    title: "Instant de joie à la sortie des mariés",
    description: "La musique qui démarre au bon moment pour porter l'émotion et l'énergie des invités.",
    image: "assets/images/ceremonie-bulles.jpg",
    objectPos: "center 35%",
  },
  {
    slug: "soiree-salle-en-pierre",
    category: "Privé",
    location: "Domaine en pierre · Gironde",
    title: "Danse conviviale en soirée privée",
    description: "Éclairage maîtrisé sur les murs en pierre et piste pleine jusqu'au bout de la nuit.",
    image: "assets/images/soiree-pierre.jpg",
  },
  {
    slug: "regie-sobre-integree",
    category: "Matériel",
    location: "Installation",
    title: "Régie sobre et intégrée",
    description: "Un poste de mixage esthétique et fiable, conçu pour s'intégrer aux plus beaux lieux.",
    image: "assets/images/platine-opus.jpg",
  },
];

const appEl = document.getElementById("app");
const headerEl = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");
const mobileMenu = document.getElementById("mobile-menu");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 3000);
}

function openLightbox(src, caption = "") {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
}

function closeMobileMenu() {
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
}

function buildWaveformBars() {
  const heights = [10, 18, 12, 24, 15, 28, 14, 22, 16, 26, 12, 20, 27, 15, 23, 18, 25, 13, 21, 16, 24, 14, 19, 11];
  return heights
    .map(
      (h, idx) =>
        `<span class="wave-bar" style="--peak:${h}px; animation-delay:${(idx * 0.08).toFixed(2)}s; animation-duration:${(1.25 + (idx % 5) * 0.16).toFixed(2)}s;"></span>`
    )
    .join("");
}

function arrowLeftIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`;
}

function chevronRightIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
}

function arrowUpRightIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;
}

function phoneIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;
}

function mailIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`;
}

function expandIcon() {
  return `<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`;
}

function checkIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function renderSubpageFooter() {
  return `
    <footer class="subpage-foot">
      <span>BPMEVENEMENTS · DJ indépendant à Ambarès-et-Lagrave (33440)</span>
      <span><a href="${CONTACT_PHONE_HREF}">${CONTACT_PHONE}</a> · <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></span>
    </footer>
  `;
}

/* ===== Views ===== */

function renderHome() {
  return `
    <section class="hero">
      <div class="hero-bg" aria-hidden="true">
        <img src="assets/images/hero-soiree.jpg" alt="" />
      </div>
      <div class="hero-gradient-top" aria-hidden="true"></div>
      <div class="hero-gradient-bottom" aria-hidden="true"></div>
      <div class="grain-overlay" aria-hidden="true"></div>

      <div class="hero-center fade-up">
        <div class="hero-rule" aria-hidden="true"></div>
        <h1 class="hero-title">
          BPM
          <span>Événements</span>
        </h1>
        <div class="waveform" aria-hidden="true">${buildWaveformBars()}</div>
        <p class="hero-tagline">Mariages · Anniversaires · Événements privés</p>
        <p class="hero-subnote">
          <span>DJ indépendant, son &amp; lumière à Bordeaux &amp; Nouvelle-Aquitaine</span>
          <a href="${CONTACT_PHONE_HREF}">${CONTACT_PHONE}</a>
        </p>
      </div>

      <div class="showcase-strip fade-up" style="--delay: 140ms;">
        <a href="#/prestations/mariages" class="showcase-card accent-blue">
          <span class="vertical-label">Mariages</span>
          <div class="showcase-thumb">
            <img src="assets/images/mariage-chateau.avif" alt="Cérémonie de mariage en extérieur devant un château" />
          </div>
          <div class="showcase-body">
            <span class="showcase-eyebrow">Prestation phare</span>
            <span class="showcase-title">Mariages sur mesure</span>
            <span class="showcase-subtitle">Cérémonie, cocktail &amp; soirée</span>
          </div>
          <span class="showcase-chevron">${chevronRightIcon()}</span>
        </a>

        <a href="#/formules" class="showcase-card accent-rose">
          <span class="vertical-label">Formules</span>
          <div class="showcase-thumb">
            <img src="assets/images/soiree-ambre.jpg" alt="Régie DJ éclairée en ambre pendant une soirée" />
          </div>
          <div class="showcase-body">
            <span class="showcase-eyebrow">Sur devis</span>
            <span class="showcase-title">Nos formules</span>
            <span class="showcase-subtitle">Mariages, cocktails &amp; fêtes</span>
          </div>
          <span class="showcase-chevron">${chevronRightIcon()}</span>
        </a>

        <a href="#/galerie" class="showcase-card accent-amber">
          <span class="vertical-label">Galerie</span>
          <div class="showcase-thumb">
            <img src="assets/images/duo-saxo.jpg" alt="Ambiance cocktail en noir et blanc" style="object-position:center 15%;" />
          </div>
          <div class="showcase-body">
            <span class="showcase-eyebrow">En images</span>
            <span class="showcase-title">Instants réels</span>
            <span class="showcase-subtitle">Cocktails, domaines &amp; pistes</span>
          </div>
          <span class="showcase-chevron">${chevronRightIcon()}</span>
        </a>
      </div>
    </section>
  `;
}

function renderPrestations() {
  const cards = PRESTATIONS.map(
    (item, i) => `
      <a href="#/prestations/${item.slug}" class="media-card fade-up" style="--delay:${i * 75}ms;">
        <div class="media-card-img">
          <img src="${item.image}" alt="${item.title}" style="${item.objectPos ? `object-position:${item.objectPos};` : ""}" />
        </div>
        <span class="label-caps">${item.tag}</span>
        <h2 class="media-card-title">${item.title}</h2>
        <p class="media-card-desc">${item.short}</p>
      </a>
    `
  ).join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <div class="page-header fade-up">
          <span class="label-caps">Événements privés</span>
          <h1 class="page-title">Prestations</h1>
          <p class="page-lead">
            Une approche élégante et conviviale. Chaque prestation est pensée autour de votre lieu,
            de vos invités et de votre sélection musicale.
          </p>
        </div>
        <div class="content-grid">${cards}</div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderPrestationDetail(slug) {
  const item = PRESTATIONS.find((p) => p.slug === slug);
  if (!item) return renderPrestations();

  const pointsHtml = item.points
    .map(
      (pt) => `
        <div class="glass-card detail-row">
          <div class="detail-row-text">
            <span class="detail-row-title">${pt.title}</span>
            <span class="detail-row-sub">${pt.sub}</span>
          </div>
          ${checkIcon()}
        </div>
      `
    )
    .join("");

  const stripHtml = item.gallery
    .map(
      (img) =>
        `<img src="${img}" alt="${item.title}" data-lightbox="${img}" data-caption="${item.title} · BPMEVENEMENTS" />`
    )
    .join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <a href="#/prestations" class="back-link">${arrowLeftIcon()} Retour aux prestations</a>
        <div class="detail-grid">
          <div class="detail-sticky fade-up">
            <div>
              <span class="label-caps">${item.tag}</span>
              <h1 class="detail-title" style="margin-top:0.5rem;">${item.title}</h1>
            </div>
            <p class="detail-desc">${item.description}</p>
            <div>
              <span class="label-caps" style="display:block; margin-bottom:0.85rem;">Inclus dans l'accompagnement</span>
              <div class="detail-list">${pointsHtml}</div>
            </div>
            <div class="detail-actions">
              <a href="#/infos?formule=${item.formuleSlug}" class="btn-primary">Demander un devis ${arrowUpRightIcon()}</a>
              <a href="#/formules/${item.formuleSlug}" class="btn-ghost">Voir la formule liée</a>
            </div>
          </div>

          <div class="fade-up" style="--delay:120ms;">
            <div class="detail-cover square">
              <img src="${item.image}" alt="${item.title}" data-lightbox="${item.image}" data-caption="${item.title}" style="cursor:zoom-in;" />
            </div>
            <div class="detail-gallery-strip">${stripHtml}</div>
          </div>
        </div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderFormules() {
  const cards = FORMULES.map(
    (item, i) => `
      <a href="#/formules/${item.slug}" class="media-card fade-up" style="--delay:${i * 70}ms;">
        <div class="media-card-img">
          <img src="${item.image}" alt="${item.title}" style="${item.objectPos ? `object-position:${item.objectPos};` : ""}" />
        </div>
        <div class="media-card-meta">
          <span class="badge-pill">${item.category}</span>
          <span class="media-card-price">${item.price}</span>
        </div>
        <h2 class="media-card-title">${item.title}</h2>
        <p class="media-card-desc">${item.short}</p>
      </a>
    `
  ).join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <div class="page-header fade-up">
          <span class="label-caps">Packs &amp; accompagnement</span>
          <h1 class="page-title">Formules</h1>
          <p class="page-lead">
            Chaque réception est unique. Les tarifs s'adaptent à votre lieu, au nombre d'invités et au
            déroulé de la journée : un devis personnalisé vous est établi sur demande.
          </p>
        </div>
        <div class="content-grid">${cards}</div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderFormuleDetail(slug) {
  const item = FORMULES.find((f) => f.slug === slug);
  if (!item) return renderFormules();

  const includesHtml = item.includes
    .map(
      (inc) => `
        <div class="glass-card detail-row">
          <div class="detail-row-text">
            <span class="detail-row-title">${inc.title}</span>
            <span class="detail-row-sub">${inc.sub}</span>
          </div>
          ${checkIcon()}
        </div>
      `
    )
    .join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <a href="#/formules" class="back-link">${arrowLeftIcon()} Retour aux formules</a>
        <div class="detail-grid">
          <div class="detail-sticky fade-up">
            <div>
              <span class="badge-pill">${item.category}</span>
              <h1 class="detail-title" style="margin-top:0.85rem;">${item.title}</h1>
              <p class="media-card-price" style="font-size:1.25rem; margin-top:0.5rem;">${item.price}</p>
            </div>
            <p class="detail-desc">${item.description}</p>
            <div>
              <span class="label-caps" style="display:block; margin-bottom:0.85rem;">Détails de la formule</span>
              <div class="detail-list">${includesHtml}</div>
            </div>
            <div class="detail-actions">
              <a href="#/infos?formule=${item.slug}" class="btn-primary">Demander cette formule ${arrowUpRightIcon()}</a>
              <a href="#/fiches-techniques" class="btn-ghost">Voir les fiches techniques</a>
            </div>
          </div>

          <div class="fade-up" style="--delay:120ms;">
            <div class="detail-cover square">
              <img src="${item.image}" alt="${item.title}" data-lightbox="${item.image}" data-caption="${item.title}" style="cursor:zoom-in;" />
            </div>
          </div>
        </div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderFichesTechniques() {
  const cards = FICHES_TECHNIQUES.map(
    (item, i) => `
      <a href="#/fiches-techniques/${item.slug}" class="media-card fade-up" style="--delay:${i * 75}ms;">
        <div class="media-card-img">
          <img src="${item.image}" alt="${item.title}" style="${item.objectPos ? `object-position:${item.objectPos};` : ""}" />
        </div>
        <span class="badge-pill" style="align-self:flex-start;">${item.category}</span>
        <h2 class="media-card-title">${item.title}</h2>
        <p class="media-card-desc">${item.short}</p>
      </a>
    `
  ).join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <div class="page-header fade-up">
          <span class="label-caps">Équipements professionnels aux normes</span>
          <h1 class="page-title">Fiches techniques</h1>
          <p class="page-lead">
            BPMEVENEMENTS utilise du matériel professionnel de qualité et aux normes. Le système son
            amplifié haute définition couvre des prestations de 100 à 350 personnes, et l'éclairage
            repose principalement sur des projecteurs à LEDs à faible consommation électrique.
          </p>
        </div>
        <div class="content-grid">${cards}</div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderFicheDetail(slug) {
  const item = FICHES_TECHNIQUES.find((f) => f.slug === slug);
  if (!item) return renderFichesTechniques();

  const groupsHtml = item.groups
    .map(
      (g, i) => `
        <div class="glass-card spec-card fade-up" style="--delay:${i * 60}ms;">
          <span class="label-caps">${g.heading}</span>
          <ul class="spec-list">
            ${g.items.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        </div>
      `
    )
    .join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <a href="#/fiches-techniques" class="back-link">${arrowLeftIcon()} Retour aux fiches techniques</a>
        <div class="page-header fade-up">
          <span class="badge-pill">${item.category}</span>
          <h1 class="page-title" style="margin-top:0.8rem;">${item.title}</h1>
          <p class="page-lead">${item.description}</p>
        </div>
        <div class="spec-grid">${groupsHtml}</div>
        <div class="detail-actions" style="margin-top:2.25rem;">
          <a href="#/infos" class="btn-primary">Nous contacter ${arrowUpRightIcon()}</a>
          <a href="${CONTACT_PHONE_HREF}" class="btn-ghost">${phoneIcon()} ${CONTACT_PHONE}</a>
        </div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderPartenaires() {
  const cards = PARTENAIRES.map(
    (p, i) => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="glass-card-hover partner-card fade-up" style="--delay:${i * 55}ms;">
        <div class="partner-meta">
          <span class="label-caps">${p.category}</span>
          <span class="partner-name">${p.name}</span>
          <span class="partner-domain">${p.domain}</span>
        </div>
        ${arrowUpRightIcon()}
      </a>
    `
  ).join("");

  return `
    <section class="page-container">
      <div class="page-inner-narrow">
        <div class="page-header fade-up">
          <span class="label-caps">Lieux, prestataires &amp; équipements</span>
          <h1 class="page-title">Partenaires</h1>
          <p class="page-lead">
            Les lieux, traiteurs, réseaux et marques avec lesquels BPMEVENEMENTS collabore régulièrement.
          </p>
        </div>
        <div class="partners-grid">${cards}</div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderGalerie() {
  const cards = GALERIE.map(
    (item, i) => `
      <a href="#/galerie/${item.slug}" class="gallery-card fade-up" style="--delay:${i * 60}ms;">
        <div class="gallery-thumb">
          <img src="${item.image}" alt="${item.title}" style="${item.objectPos ? `object-position:${item.objectPos};` : ""}" />
          <div class="gallery-overlay">
            <span class="gallery-action-circle">${expandIcon()}</span>
          </div>
          <span class="gallery-tag">${item.category}</span>
        </div>
        <span class="label-caps">${item.location}</span>
        <h2 class="gallery-title">${item.title}</h2>
      </a>
    `
  ).join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <div class="page-header fade-up">
          <span class="label-caps">Photos issues de vraies prestations</span>
          <h1 class="page-title">Galerie</h1>
          <p class="page-lead">
            Quelques instants captés lors de cérémonies, cocktails, mariages et soirées privées en Gironde
            et dans le Sud-Ouest.
          </p>
        </div>
        <div class="content-grid">${cards}</div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderGalerieDetail(slug) {
  const idx = GALERIE.findIndex((g) => g.slug === slug);
  if (idx === -1) return renderGalerie();
  const item = GALERIE[idx];
  const prev = GALERIE[(idx - 1 + GALERIE.length) % GALERIE.length];
  const next = GALERIE[(idx + 1) % GALERIE.length];

  return `
    <section class="page-container">
      <div class="page-inner-narrow fade-up">
        <a href="#/galerie" class="back-link">${arrowLeftIcon()} Retour à la galerie</a>
        <div class="detail-cover video">
          <img src="${item.image}" alt="${item.title}" style="${item.objectPos ? `object-position:${item.objectPos};` : ""}" data-lightbox="${item.image}" data-caption="${item.title} (${item.location})" />
        </div>
        <div style="margin-top:1.75rem; display:flex; flex-direction:column; gap:0.75rem;">
          <span class="label-caps">${item.category} · ${item.location}</span>
          <h1 class="detail-title">${item.title}</h1>
          <p class="detail-desc">${item.description}</p>
        </div>
        <div class="detail-actions" style="margin-top:2rem; justify-content:space-between;">
          <a href="#/galerie/${prev.slug}" class="btn-ghost">${arrowLeftIcon()} Photo précédente</a>
          <a href="#/galerie/${next.slug}" class="btn-ghost">Photo suivante ${chevronRightIcon()}</a>
        </div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

function renderInfos(params) {
  const preselected = params.get("formule") || "mariage-integral";

  const optionsHtml = FORMULES.map(
    (f) => `<option value="${f.title}" ${f.slug === preselected ? "selected" : ""}>${f.title}</option>`
  ).join("");

  return `
    <section class="page-container">
      <div class="page-inner">
        <div class="info-grid">
          <div class="info-content fade-up">
            <div>
              <span class="label-caps">DJ indépendant · Gironde &amp; Nouvelle-Aquitaine</span>
              <h1 class="page-title">Infos &amp; Contact</h1>
            </div>

            <p class="info-text">
              Basé à Ambarès-et-Lagrave près de Bordeaux, <strong>BPMEVENEMENTS</strong> conçoit la
              sonorisation, la mise en lumière et l'animation musicale de vos mariages, anniversaires,
              cocktails et soirées privées, entièrement sur mesure.
            </p>
            <p class="info-text">
              À l'écoute de vos envies avant le jour J et attentif au rythme de vos invités le soir même,
              chaque détail technique reste sobre et discret pour laisser toute la place à votre moment.
            </p>

            <div>
              <span class="label-caps" style="display:block; margin-bottom:1rem;">Engagements</span>
              <div class="pillars-grid">
                <div class="pillar-item">
                  <span class="pillar-name">Écoute &amp; sur-mesure</span>
                  <span class="pillar-role">Playlist pensée avec vous</span>
                </div>
                <div class="pillar-item">
                  <span class="pillar-name">Son &amp; lumière soignés</span>
                  <span class="pillar-role">Matériel professionnel &amp; discret</span>
                </div>
              </div>
            </div>

            <div class="glass-card contact-card">
              <div class="contact-links-bar">
                <a href="${CONTACT_PHONE_HREF}" class="contact-direct">${phoneIcon()} ${CONTACT_PHONE}</a>
                <a href="mailto:${CONTACT_EMAIL}" class="contact-direct">${mailIcon()} ${CONTACT_EMAIL}</a>
                <span class="contact-address">33440 AMBARES ET LAGRAVE, FRANCE</span>
              </div>

              <span class="label-caps">Demande de devis</span>

              <form class="contact-form" id="contact-form">
                <div class="form-row">
                  <div class="field">
                    <label for="f-name">Nom / Prénom</label>
                    <input id="f-name" name="name" type="text" placeholder="Ex. Camille &amp; Thomas" required />
                  </div>
                  <div class="field">
                    <label for="f-email">Email</label>
                    <input id="f-email" name="email" type="email" placeholder="vous@exemple.fr" required />
                  </div>
                </div>

                <div class="form-row">
                  <div class="field">
                    <label for="f-date">Date souhaitée</label>
                    <input id="f-date" name="date" type="date" />
                  </div>
                  <div class="field">
                    <label for="f-place">Lieu / Ville</label>
                    <input id="f-place" name="place" type="text" placeholder="Ex. Bordeaux, Saint-Émilion..." />
                  </div>
                </div>

                <div class="field">
                  <label for="f-formule">Prestation / Formule</label>
                  <select id="f-formule" name="formule">
                    ${optionsHtml}
                    <option value="Autre événement privé">Autre événement privé</option>
                  </select>
                </div>

                <div class="field">
                  <label for="f-msg">Parlez-nous de votre événement</label>
                  <textarea id="f-msg" name="message" placeholder="Nombre d'invités, ambiance recherchée, cérémonie laïque..."></textarea>
                </div>

                <div class="detail-actions" style="margin-top:0.35rem;">
                  <button type="submit" class="btn-primary">Préparer l'email ${arrowUpRightIcon()}</button>
                  <button type="button" class="btn-ghost" id="copy-request">Copier le résumé</button>
                </div>
              </form>
            </div>
          </div>

          <div class="info-portrait fade-up" style="--delay:130ms;">
            <img src="assets/images/cocktail-chateau.jpg" alt="Régie DJ en extérieur devant un domaine en pierre et une piscine" />
            <div class="info-caption">Cocktail en plein air devant un domaine en pierre (Gironde).</div>
          </div>
        </div>
        ${renderSubpageFooter()}
      </div>
    </section>
  `;
}

/* ===== Routing ===== */

function parseRoute() {
  const rawHash = window.location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart = ""] = rawHash.split("?");
  const segments = pathPart.split("/").filter(Boolean);
  const params = new URLSearchParams(queryPart);
  return { segments, params };
}

function updateActiveNav(activeKey) {
  document.querySelectorAll("[data-route]").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === activeKey);
  });
}

function bindDynamicHandlers() {
  appEl.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(el.dataset.lightbox, el.dataset.caption || "");
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    const buildSummary = () => {
      const fd = new FormData(form);
      const name = fd.get("name") || "Inconnu";
      const email = fd.get("email") || "Non renseigné";
      const date = fd.get("date") || "À préciser";
      const place = fd.get("place") || "À préciser";
      const formule = fd.get("formule") || "Non précisée";
      const msg = fd.get("message") || "Aucun détail supplémentaire";
      return `Demande de devis (BPMEVENEMENTS)\nNom : ${name}\nEmail : ${email}\nDate : ${date}\nLieu : ${place}\nFormule : ${formule}\n\nMessage :\n${msg}`;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const summary = buildSummary();
      const subject = encodeURIComponent(`Devis BPMEVENEMENTS : ${new FormData(form).get("formule")}`);
      const body = encodeURIComponent(summary);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      showToast("Ouverture de votre messagerie...");
    });

    const copyBtn = document.getElementById("copy-request");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(buildSummary());
          showToast("Résumé copié dans le presse-papiers !");
        } catch {
          showToast("Impossible de copier automatiquement.");
        }
      });
    }
  }
}

function render() {
  const { segments, params } = parseRoute();
  const root = segments[0] || "";
  const slug = segments[1] || "";

  let html = "";
  let activeKey = "home";

  switch (root) {
    case "prestations":
      activeKey = "prestations";
      html = slug ? renderPrestationDetail(slug) : renderPrestations();
      break;
    case "formules":
      activeKey = "formules";
      html = slug ? renderFormuleDetail(slug) : renderFormules();
      break;
    case "galerie":
      activeKey = "galerie";
      html = slug ? renderGalerieDetail(slug) : renderGalerie();
      break;
    case "fiches-techniques":
      activeKey = "fiches-techniques";
      html = slug ? renderFicheDetail(slug) : renderFichesTechniques();
      break;
    case "partenaires":
      activeKey = "partenaires";
      html = renderPartenaires();
      break;
    case "infos":
      activeKey = "infos";
      html = renderInfos(params);
      break;
    default:
      activeKey = "home";
      html = renderHome();
      break;
  }

  appEl.innerHTML = html;
  updateActiveNav(activeKey);
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "instant" });
  bindDynamicHandlers();
}

/* Global events */
window.addEventListener("hashchange", render);
window.addEventListener("scroll", () => {
  headerEl.classList.toggle("scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.add("open");
  mobileMenu.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
});

menuClose.addEventListener("click", closeMobileMenu);
mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeMobileMenu();
  }
});

render();
