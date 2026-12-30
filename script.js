// Navigation par onglets (style dashboard)
const navItems = document.querySelectorAll('.nav-item');
const panels = document.querySelectorAll('.panel');

navItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    navItems.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// Filtre des projets
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    projectCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? 'block' : 'none';
    });
  });
});

// Contenu des fiches détaillées (modale)
const projectDetails = {
  sodicam: {
    title: "Reporting hebdomadaire automatisé — Sodicam 2 (Renault Group)",
    body: `
      <p><strong>Le besoin métier :</strong> Chaque semaine, le réseau terrain (MRAV, RTAS, etc.) doit recevoir un magazine PDF synthétisant les actions, informations et suivis de la semaine. Avant l'automatisation, la collecte, le tri par cible et la mise en page prenaient un temps considérable.</p>

      <p><strong>La solution mise en place :</strong> Un outil centralisé sous Excel (<code>.xlsm</code>) qui structure le flux de bout en bout :</p>
      <ul>
        <li><strong>Collecte &amp; structuration :</strong> Extraction des données hebdomadaires (SharePoint / exports Salesforce) via <strong>Power Query</strong> vers une table dédiée (<em>Hebdos</em>).</li>
        <li><strong>Tableau de bord de pilotage :</strong> Sélection de la semaine et de l'année, compteurs dynamiques (Actions / Infos / Suivis) et graphiques de répartition pour les périmètres MRAV et RTAS.</li>
        <li><strong>Génération automatique des PowerPoint (VBA) :</strong> Des macros lisent la table filtrée par semaine/année/cible et injectent automatiquement titres, contenus et liens hypertextes dans les modèles PowerPoint grâce à un système de balises (<code>&lt;&lt;NS&gt;&gt;</code>, <code>&lt;&lt;Titre_Act&gt;&gt;</code>, <code>&lt;&lt;PJ_Inf&gt;&gt;</code>, etc.). Il suffit ensuite de vérifier la mise en page et d'exporter en PDF.</li>
        <li><strong>Préparation des e-mails Outlook (VBA) :</strong> Création en un clic des brouillons d'envoi (objet, destinataires, texte à puces, liens) tout en conservant la signature par défaut.</li>
        <li><strong>Moteur de recherche interne (VBA) :</strong> Fonction personnalisée <code>FiltreIntelligent</code> permettant de retrouver n'importe quel ancien message par semaine, année, cible et mots-clés multiples dans l'onglet <em>HistoriqueMAG</em>.</li>
      </ul>

      <p><strong>Démo portfolio (anonymisée &amp; portable) :</strong> Pour respecter la confidentialité de l'entreprise, les connexions SharePoint, les adresses e-mail internes et les chemins locaux ont été retirés. Les macros utilisent désormais des chemins dynamiques (<code>ThisWorkbook.Path</code>) et un jeu de données fictif pour que l'outil fonctionne sur n'importe quel poste.</p>

      <p style="margin-top: 1rem;">
        <a href="Demo_Mag_Auto_Portfolio.zip" download class="btn-primary">Télécharger la démo (.zip)</a>
      </p>
      <p class="hint">Extraire les 3 fichiers (.xlsm + 2 modèles .pptx) dans le même dossier avant d'ouvrir Excel.</p>
    `
  },
  alpine: {
    title: "Reportage Alpine (13 min)",
    body: `
      <p><strong>Rôle :</strong> Chef de projet (réalisation en 4 semaines).</p>
      <p><strong>Mission :</strong> Concevoir et livrer un reportage vidéo de 13 minutes sur la marque Alpine dans le cadre du Bachelor Marketing Digital.</p>
      <ul>
        <li>Cadrage du sujet, découpage des tâches et suivi du planning.</li>
        <li>Coordination des intervenants et gestion des aléas jusqu'à la livraison finale.</li>
      </ul>
      <p style="margin-top: 1rem;">
        <a href="https://youtu.be/UHIsexxL_8U" target="_blank" rel="noopener noreferrer" class="btn-primary">Regarder le reportage sur YouTube</a>
      </p>
    `
  },
  marbrier: {
    title: "Création d'un site web pour un marbrier",
    body: `
      <p><strong>Rôle :</strong> Chef de projet sur une équipe de 8 à 10 personnes (spécialités différentes).</p>
      <p><strong>Mission :</strong> Piloter la création complète d'un site web pour un artisan marbrier, de la compréhension du besoin jusqu'à la mise en ligne.</p>
      <ul>
        <li>Alignement entre les différents profils techniques et marketing.</li>
        <li>Suivi de l'avancement, arbitrage des priorités et respect de la deadline.</li>
      </ul>
      <video controls playsinline style="width: 100%; border-radius: 8px; margin-top: 1rem;">
        <source src="demo-marbrier.mp4" type="video/mp4">
        Votre navigateur ne prend pas en charge la lecture vidéo.
      </video>
      <p class="hint">Aperçu vidéo du site (l'hébergement d'origine étant amené à être résilié par le propriétaire).</p>
    `
  }
};

const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.open-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = projectDetails[btn.dataset.project];
    if (!data) return;
    modalBody.innerHTML = `<h2>${data.title}</h2>${data.body}`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};

modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
