/* BPM Événements — SPA inspirée du template Velvet Dark (Lovable)
 * Événements privés & professionnels uniquement : mariages, anniversaires, cocktails, séminaires.
 */

const CONTACT_EMAIL = "contact@bpmevenements.com";

const PRESTATIONS = [
  {
    slug: "mariages",
    tag: "Mariage · Sur mesure",
    title: "Mariages",
    short: "De la cérémonie laïque au dernier morceau sur la piste, une ambiance pensée à votre image.",
    description:
      "Chaque mariage mérite une bande-son qui vous ressemble, sans cliché ni surcharge. BPM Événements accompagne l'ensemble de votre journée : sonorisation discrète de la cérémonie laïque, fond musical élégant pour le vin d'honneur, gestion fluide des discours et montée en énergie jusqu'au bout de la nuit.",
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
      "Le cocktail donne le ton de votre événement. Grâce à une régie compacte et élégante, BPM Événements s'installe en intérieur comme en extérieur pour diffuser une ambiance nu-disco, deep chill, funk ou bossa nova au juste volume, afin de laisser vos invités échanger confortablement.",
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
      { title: "Option Live Saxo", sub: "Collaboration possible avec un saxophoniste en direct" },
      { title: "Micro sans fil", sub: "Prise de parole claire pour les discours et remerciements" },
    ],
    formuleSlug: "ceremonie-cocktail",
  },
  {
    slug: "entreprise",
    tag: "Professionnel · B2B",
    title: "Événements d'entreprise",
    short: "Séminaires, inaugurations et soirées annuelles avec une régie technique irréprochable.",
    description:
      "Pour vos lancements de produit, conventions, séminaires ou dîners de fin d'année, BPM Événements assure une prestation sobre, ponctuelle et fiable : diffusion audio, micros HF pour les interventions, mise en lumière aux couleurs de votre marque et ambiance musicale adaptée à votre public.",
    image: "assets/images/regie-scene.jpg",
    objectPos: "center 82%",
    gallery: [
      "assets/images/platine-opus.jpg",
      "assets/images/cocktail-terrasse.jpg",
      "assets/images/cocktail-jardin.avif",
      "assets/images/soiree-pierre.jpg",
    ],
    points: [
      { title: "Sonorisation conférences", sub: "Enceintes colonne discrètes et micros HF fiables" },
      { title: "Éclairage scénique", sub: "Totems noirs habillés et mise en valeur du lieu" },
      { title: "Timing rigoureux", sub: "Repérage préalable, installation anticipée et devis clair" },
      { title: "Ambiance afterwork", sub: "De la musique de fond élégante au moment festif" },
    ],
    formuleSlug: "regie-technique",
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
      "La formule pensée pour les mariés qui souhaitent profiter pleinement sans se soucier de la technique ni du rythme. Du premier verre jusqu'à la fin de soirée, BPM Événements coordonne chaque temps fort avec vos prestataires.",
    image: "assets/images/soiree-ambre.jpg",
    includes: [
      { title: "Préparation sur mesure", sub: "Échanges illimités, fiche déroulement et blacklist" },
      { title: "Cocktail + dîner + soirée dansante", sub: "Transition fluide entre chaque moment de la réception" },
      { title: "Système son professionnel", sub: "Son chaleureux et équilibré jusqu'à 200+ invités" },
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
      { title: "Régie DJ Pioneer complète", sub: "Matériel de secours prévu à chaque prestation" },
      { title: "Éclairage de piste élégant", sub: "Rendu chaleureux sans effet boîte de nuit agressif" },
      { title: "Micro HF à disposition", sub: "Pour les discours, jeux ou animations familiales" },
    ],
  },
  {
    slug: "duo-saxophoniste",
    category: "Option Live",
    title: "Duo DJ & Saxophoniste",
    price: "En option",
    short: "La rencontre d'un DJ set et d'un musicien live pour un cocktail inoubliable.",
    description:
      "Apportez une touche chaleureuse et organique à votre vin d'honneur, votre cocktail dînatoire ou le lancement de la soirée dansante. Le saxophoniste improvise en direct au milieu des invités, en parfaite complicité avec la régie.",
    image: "assets/images/duo-saxo.jpg",
    includes: [
      { title: "Set live au saxophone", sub: "Passages acoustiques et amplifiés pendant le cocktail" },
      { title: "Répertoire lounge, soul & house douce", sub: "Adapté au rythme et à l'énergie du public" },
      { title: "Déambulation possible", sub: "Une proximité naturelle avec vos invités" },
      { title: "Coordination technique incluse", sub: "Balance et sonorisation gérées intégralement" },
    ],
  },
  {
    slug: "regie-technique",
    category: "Technique",
    title: "Régie Son & Lumière",
    price: "Sur devis",
    short: "Matériel professionnel fiable et sobre pour vos événements privés ou d'entreprise.",
    description:
      "BPM Événements met en œuvre un équipement soigneusement entretenu : régies Pioneer DJ de dernière génération, systèmes son colonne discrets, totems habillés et câblage invisible pour une finition visuelle irréprochable.",
    image: "assets/images/platine-opus.jpg",
    includes: [
      { title: "Contrôleurs Pioneer DJ", sub: "Opus-Quad & XDJ-RX3 pour une fiabilité totale" },
      { title: "Diffusion acoustique soignée", sub: "Calibration selon la taille et l'acoustique du lieu" },
      { title: "Habillage cabine noir", sub: "Esthétique sobre qui s'efface au profit de votre décor" },
      { title: "Doublage sécurité", sub: "Système de secours embarqué à chaque événement" },
    ],
  },
  {
    slug: "mise-en-lumiere",
    category: "Lumière",
    title: "Mise en lumière architecturale",
    price: "En option",
    short: "Sublimez les murs en pierre, poutres et jardins avec des projecteurs sur batterie.",
    description:
      "La lumière transforme instantanément une salle de réception. Grâce à des projecteurs LED sans fil, nous habillons les pierres, façades, arbres ou charpentes dans la teinte exacte de votre décoration pour créer une atmosphère feutrée.",
    image: "assets/images/piste-danse.jpg",
    includes: [
      { title: "Projecteurs LED sur batterie", sub: "Aucun câble au sol pour une esthétique parfaite" },
      { title: "Teintes personnalisées", sub: "Blanc chaud, ambre, champagne ou couleur de thème" },
      { title: "Intérieur & extérieur", sub: "Mise en valeur des façades, arches et arbres" },
      { title: "Évolution au fil de la soirée", sub: "Atmosphère douce au dîner, rythmée pour la danse" },
    ],
  },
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
    title: "Duo DJ & saxophoniste en direct",
    description: "Une collaboration musicale live pour donner du relief et de la chaleur à votre apéritif.",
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
    slug: "regie-pioneer-opus",
    category: "Matériel",
    location: "Régie technique",
    title: "Cabinage sobre & Pioneer Opus-Quad",
    description: "Un poste de mixage esthétique et fiable, conçu pour s'intégrer aux plus beaux lieux.",
    image: "assets/images/platine-opus.jpg",
  },
];

const AGENDA = [
  { day: "MAI", month: "2027", region: "Gironde & Bordeaux", title: "Saison Printemps — Mariages & Cocktails", venue: "Événements privés · 1 à 2 dates encore ouvertes", status: "limited" },
  { day: "JUIN", month: "2027", region: "Nouvelle-Aquitaine", title: "Début d'été — Mariages en domaine", venue: "Châteaux, granges & extérieurs", status: "booked" },
  { day: "JUIL", month: "2027", region: "Gironde · Bassin d'Arcachon", title: "Plein été — Mariages & Anniversaires", venue: "Dernier créneau sur demande", status: "limited" },
  { day: "AOÛT", month: "2027", region: "Gironde & départements voisins", title: "Août — Soirées estivales & réceptions", venue: "Dates encore disponibles selon le week-end", status: "available" },
  { day: "SEPT", month: "2027", region: "Nouvelle-Aquitaine", title: "Arrière-saison — Mariages & Séminaires", venue: "Période idéale pour les cocktails en plein air", status: "available" },
  { day: "OCT+", month: "2027", region: "Gironde & Bordeaux", title: "Automne / Hiver — Anniversaires & Entreprises", venue: "Réservations ouvertes pour fêtes privées et dîners", status: "available" },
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

function expandIcon() {
  return `<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`;
}

function checkIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function renderSubpageFooter() {
  return `
    <footer class="subpage-foot">
      <span>BPM Événements · DJ indépendant — Ambarès-et-Lagrave (Gironde &amp; Nouvelle-Aquitaine)</span>
      <span>Mariages, anniversaires, cocktails &amp; événements privés</span>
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
        <p class="hero-subnote">DJ indépendant, son &amp; lumière — Bordeaux &amp; Nouvelle-Aquitaine</p>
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
            <span class="showcase-eyebrow">À la carte</span>
            <span class="showcase-title">Packs &amp; options</span>
            <span class="showcase-subtitle">Son, lumière &amp; live saxo</span>
          </div>
          <span class="showcase-chevron">${chevronRightIcon()}</span>
        </a>

        <a href="#/galerie" class="showcase-card accent-amber">
          <span class="vertical-label">Galerie</span>
          <div class="showcase-thumb">
            <img src="assets/images/duo-saxo.jpg" alt="DJ et saxophoniste en direct en noir et blanc" />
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
          <span class="label-caps">Événements privés &amp; professionnels</span>
          <h1 class="page-title">Prestations</h1>
          <p class="page-lead">
            Une approche élégante, conviviale et sans effet boîte de nuit. Chaque prestation est pensée
            autour de votre lieu, de vos invités et de votre sélection musicale.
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
        `<img src="${img}" alt="${item.title}" data-lightbox="${img}" data-caption="${item.title} — BPM Événements" />`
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
          <span class="label-caps">Packs &amp; options à la carte</span>
          <h1 class="page-title">Formules</h1>
          <p class="page-lead">
            Chaque événement ayant ses propres besoins (nombre d'invités, durée, extérieur, options live),
            les tarifs sont établis sur devis personnalisé sous 24 à 48h.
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
              <a href="#/disponibilites" class="btn-ghost">Voir les disponibilités</a>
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
          <img src="${item.image}" alt="${item.title}" style="${item.objectPos ? `object-position:${item.objectPos};` : ""}" data-lightbox="${item.image}" data-caption="${item.title} — ${item.location}" />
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

function renderDisponibilites() {
  const rows = AGENDA.map((slot, i) => {
    const isBooked = slot.status === "booked";
    const action =
      slot.status === "booked"
        ? `<span class="status-pill status-booked">Complet</span>`
        : slot.status === "limited"
        ? `<a href="#/infos" class="status-pill status-limited" style="text-decoration:none;">Dernières dates ${arrowUpRightIcon()}</a>`
        : `<a href="#/infos" class="btn-primary">Vérifier ${arrowUpRightIcon()}</a>`;

    return `
      <div class="glass-card-hover agenda-row fade-up ${isBooked ? "is-booked" : ""}" style="--delay:${i * 65}ms;">
        <div class="agenda-left">
          <div class="agenda-date">
            <span class="agenda-day">${slot.day}</span>
            <span class="agenda-month">${slot.month}</span>
          </div>
          <div class="agenda-info">
            <span class="label-caps">${slot.region}</span>
            <span class="agenda-title">${slot.title}</span>
            <span class="agenda-venue">${slot.venue}</span>
          </div>
        </div>
        <div>${action}</div>
      </div>
    `;
  }).join("");

  return `
    <section class="page-container">
      <div class="page-inner-narrow">
        <div class="page-header fade-up">
          <span class="label-caps">Saison 2027 · Planning indicatif</span>
          <h1 class="page-title">Disponibilités</h1>
          <p class="page-lead">
            Pour garantir un accompagnement réellement personnalisé, BPM Événements limite le nombre
            d'événements par mois. Indiquez votre date pour confirmer immédiatement sa disponibilité.
          </p>
        </div>
        <div class="agenda-list">${rows}</div>
        <p class="agenda-disclaimer">
          Note : ce planning est indicatif et à mettre à jour selon les réservations confirmées.
        </p>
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
              Basé à Ambarès-et-Lagrave près de Bordeaux, <strong>BPM Événements</strong> conçoit la
              sonorisation, la mise en lumière et l'animation musicale de vos mariages, anniversaires,
              cocktails et événements d'entreprise — exclusivement sur mesure, et sans prestation en boîte
              de nuit.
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
                  <span class="pillar-role">Matériel Pioneer pro &amp; discret</span>
                </div>
                <div class="pillar-item">
                  <span class="pillar-name">Zéro boîte de nuit</span>
                  <span class="pillar-role">Mariages, fêtes &amp; corporate</span>
                </div>
                <div class="pillar-item">
                  <span class="pillar-name">Sérénité totale</span>
                  <span class="pillar-role">Matériel de secours embarqué</span>
                </div>
              </div>
            </div>

            <div class="glass-card contact-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
                <span class="label-caps">Demande de devis</span>
                <span class="detail-row-sub">Réponse sous 24 à 48h</span>
              </div>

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
                  <textarea id="f-msg" name="message" placeholder="Nombre d'invités, ambiance recherchée, cérémonie laïque, options..."></textarea>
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
            <div class="info-caption">Cocktail en plein air — Régie Pioneer XDJ-RX3 devant un domaine en pierre (Gironde).</div>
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
      const name = fd.get("name") || "—";
      const email = fd.get("email") || "—";
      const date = fd.get("date") || "À préciser";
      const place = fd.get("place") || "À préciser";
      const formule = fd.get("formule") || "—";
      const msg = fd.get("message") || "—";
      return `Demande de devis — BPM Événements\nNom : ${name}\nEmail : ${email}\nDate : ${date}\nLieu : ${place}\nFormule : ${formule}\n\nMessage :\n${msg}`;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const summary = buildSummary();
      const subject = encodeURIComponent(`Devis BPM Événements — ${new FormData(form).get("formule")}`);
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
    case "disponibilites":
      activeKey = "disponibilites";
      html = renderDisponibilites();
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
