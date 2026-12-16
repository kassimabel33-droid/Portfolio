// Portfolio Kingdom Hearts — Abel Kassim
const projects = {
  reservation: {
    number: 'PROJECT 01', title: 'M2L · Réservation de salles', subtitle: 'M2L AP1.1 — Maquette et Documentation Utilisateur',
    description: "Maquette d'une application permettant au secrétaire de gérer les salles, les ligues, les réservants, les réservations et les équipements, après connexion sécurisée. Documentation de l'application avec un manuel utilisateur.",
    objective: "Présenter le fonctionnement de l'application de réservation et guider les utilisateurs dans sa prise en main.",
    resources: "Maquettes évaluées · Manuel utilisateur PDF "
  },
  ticketing: {
    number: 'PROJECT 02', title: 'M2L · Réservation & ticketing', subtitle: 'M2L AP1.2 — Évolution de l\'application C# & Ticketing GitLab',
    description: "Évolution de l'application WinForms C# / Access (reservationSalles) à partir des tickets GitLab : développement des modules de gestion des équipements (CRUD), recherche multi-critères des disponibilités par date/plage/capacité et calcul des statistiques par type de salle.",
    objective: "Traiter et résoudre les tickets d'évolution et de maintenance sur l'application de réservation M2L en équipe.",
    resources: "Application C# WinForms (reservationSalles2018) · Base Access · Tickets GitLab"
  },
  sql: {
    number: 'PROJECT 03', title: 'M2L · Générateur SQL', subtitle: 'M2L AP2.1 — Application de génération de requêtes SQL',
    description: "Application C# WinForms qui automatise la création de requêtes SQL : l'utilisateur sélectionne un fichier texte dont les valeurs sont séparées par des points-virgules, l'application en déduit le nom de la table à partir du nom du fichier, génère une requête INSERT INTO pour chaque ligne, puis permet de sauvegarder l'ensemble dans un fichier .sql.",
    objective: "Automatiser le traitement de requêtes SQL pour éviter la saisie manuelle de chaque insertion.",
    resources: "Application C# WinForms (.NET 8) · Lecture de fichiers .txt · Export .sql · Vidéo de démonstration"
  },
  jpo: {
    number: 'PROJECT 04', title: 'M2L · Gestion des JPO', subtitle: 'M2L AP2.2 — Application de gestion des journées portes ouvertes',
    description: "Mise en place d'un service permettant notamment de gérer les inscriptions des ligues dans le cadre des journées portes ouvertes.",
    objective: "Proposer un service de gestion des inscriptions liées aux JPO.",
    resources: "Application C# WinForms (.NET 8) · Base Access (ODBC) · Planification Gantt · Vidéo de démonstration"
  },
  website: {
    number: 'PROJECT 05', title: 'M2L · Site vitrine statique', subtitle: 'M2L AP2.3 — Site web responsive',
    description: "Développement d'un site vitrine statique pour la Maison des Ligues de Lorraine, réalisé en HTML5 et CSS3 : une page d'accueil, une page Services, une page Locaux et une page Ligues, reliées par un menu de navigation et un en-tête commun, pour présenter les services, les bâtiments et les ligues hébergées.",
    objective: "Présenter clairement les activités de l'organisation à travers un site web statique.",
    resources: "Site HTML5 / CSS3 (index, services, locaux, ligues) · Feuille de style commune · Vidéo de démonstration"
  },
  renovation: {
    number: 'PROJECT 06', title: 'Stage · Rénovation de pages web', subtitle: 'Stage 1ère année — Modernisation de contenu web',
    description: "Pendant ton stage de première année, tu as participé à la rénovation et à la modernisation de pages web du site de l'organisation. Tu as notamment travaillé sur des pages d'ateliers d'entraînement, corrigé des infobulles et créé une fenêtre pop-up pouvant afficher une image ou du texte.",
    objective: "Moderniser des pages web et améliorer certains éléments d'interface.",
    resources: "Comparatif avant / après · Document de planification Gantt · [ajouter captures et période exacte]"
  },
  veille: {
    number: 'PROJECT 07', title: 'Stage · Veille technologique', subtitle: 'Stage — Suivi de l\'actualité informatique',
    description: "Veille technologique menée pendant le stage afin de suivre l'actualité informatique et d'approfondir les connaissances en développement web.",
    objective: "S'informer régulièrement sur les évolutions et pratiques du développement web.",
    resources: "Veilles hebdomadaires intégrées aux rapports de stage · [ajouter les sujets et sources consultés]"
  }
};

// Modale des projets (index.html)
const dialog = document.querySelector('#projectDialog');
if (dialog) {
  const closeDialog = () => dialog.close();
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const project = projects[card.dataset.id];
      if (!project) return;
      document.querySelector('#dialogNumber').textContent = project.number;
      document.querySelector('#dialogTitle').textContent = project.title;
      document.querySelector('#dialogSubtitle').textContent = project.subtitle;
      document.querySelector('#dialogDescription').textContent = project.description;
      document.querySelector('#dialogObjective').textContent = project.objective;
      document.querySelector('#dialogResources').textContent = project.resources;
      const isReservation = card.dataset.id === 'reservation';
      const isTicketing = card.dataset.id === 'ticketing';
      const resourceExample = document.querySelector('#resourceExample');
      const ticketingGallery = document.querySelector('#ticketingGallery');
      const docBlock = document.querySelector('#docBlock');
      const isSql = card.dataset.id === 'sql';
      const sqlVideo = document.querySelector('#sqlVideo');
      if (sqlVideo) {
        sqlVideo.hidden = !isSql;
        sqlVideo.style.display = isSql ? '' : 'none';
        if (!isSql) sqlVideo.querySelector('video')?.pause();
      }
      const isJpo = card.dataset.id === 'jpo';
      const jpoVideo = document.querySelector('#jpoVideo');
      if (jpoVideo) {
        jpoVideo.hidden = !isJpo;
        jpoVideo.style.display = isJpo ? '' : 'none';
        if (!isJpo) jpoVideo.querySelector('video')?.pause();
      }
      const isWebsite = card.dataset.id === 'website';
      const websiteVideo = document.querySelector('#websiteVideo');
      if (websiteVideo) {
        websiteVideo.hidden = !isWebsite;
        websiteVideo.style.display = isWebsite ? '' : 'none';
        if (!isWebsite) websiteVideo.querySelector('video')?.pause();
      }
      if (resourceExample) {
        resourceExample.hidden = !isReservation;
        resourceExample.style.display = isReservation ? '' : 'none';
      }
      if (ticketingGallery) {
        ticketingGallery.hidden = !isTicketing;
        ticketingGallery.style.display = isTicketing ? '' : 'none';
      }
      if (docBlock) {
        docBlock.hidden = !isReservation;
        docBlock.style.display = isReservation ? '' : 'none';
      }
      dialog.showModal();
    });
  });
  // Met la vidéo en pause quand la fenêtre se ferme
  dialog.addEventListener('close', () => document.querySelectorAll('.resource-video video').forEach(v => v.pause()));
  document.querySelector('#dialogClose')?.addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
}

// Bascule Lumière / Ténèbres synchronisée entre les pages
const applyTheme = (isLight) => {
  document.body.classList.toggle('light-side', isLight);
  document.body.classList.toggle('dark-side', !isLight);
  const sideLabel = document.querySelector('#sideLabel');
  const switchIcon = document.querySelector('.switch-icon');
  if (sideLabel) sideLabel.textContent = isLight ? 'Ténèbres' : 'Lumière';
  if (switchIcon) switchIcon.textContent = isLight ? '☾' : '☼';
};

const savedTheme = localStorage.getItem('ak-theme');
if (savedTheme === 'light') applyTheme(true);

document.querySelector('#sideSwitch')?.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light-side');
  applyTheme(isLight);
  localStorage.setItem('ak-theme', isLight ? 'light' : 'dark');
});

// Filtres des projets (index.html)
const initProjectFilters = () => {
  const filterButtons = document.querySelectorAll('.filter[data-filter]');
  const projectCards = document.querySelectorAll('.project-card');
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      projectCards.forEach(card => {
        const shouldHide = filter !== 'all' && card.dataset.category !== filter;
        card.hidden = shouldHide;
        card.style.display = shouldHide ? 'none' : '';
      });
    });
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProjectFilters);
} else {
  initProjectFilters();
}

// Filtres de la veille technologique (veille.html)
document.querySelectorAll('.filter[data-veille-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter[data-veille-filter]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const theme = button.dataset.veilleFilter;
    document.querySelectorAll('.veille-item').forEach(item => {
      item.hidden = theme !== 'all' && item.dataset.theme !== theme;
    });
  });
});


// Zoom plein écran sur les images de la galerie
const lightbox = document.createElement('dialog');
lightbox.className = 'image-lightbox';
lightbox.innerHTML = '<button class="lightbox-close" aria-label="Fermer l\'aperçu">×</button><img src="" alt=""><p class="lightbox-caption"></p>';
document.body.appendChild(lightbox);

const lbImg = lightbox.querySelector('img');
const lbCaption = lightbox.querySelector('.lightbox-caption');
const closeLightbox = () => lightbox.close();

document.querySelectorAll('.gallery-grid img').forEach(img => {
  img.addEventListener('click', () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
