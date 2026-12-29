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
    title: "Automatisation d'un reporting hebdomadaire réseau",
    body: `
      <p><strong>Contexte :</strong> Renault Group — Sodicam 2 (étude de cas anonymisée, aucune donnée confidentielle).</p>
      <p><strong>Problème :</strong> Regrouper chaque semaine les informations destinées au réseau commercial terrain demandait un traitement manuel répétitif.</p>
      <ul>
        <li><strong>Collecte :</strong> Export depuis Salesforce et extraction automatisée depuis une page SharePoint.</li>
        <li><strong>Traitement :</strong> Nettoyage, tri et structuration automatique dans Excel.</li>
        <li><strong>Restitution :</strong> Préparation d'un support PDF hebdomadaire prêt à diffuser.</li>
      </ul>
      <p><strong>Outils :</strong> Excel, Salesforce, SharePoint.</p>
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
