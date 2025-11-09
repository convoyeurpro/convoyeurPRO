const panels = {
  dashboard: document.getElementById("dashboardPanel"),
  missions: document.getElementById("missionsPanel"),
  articles: document.getElementById("articlesPanel"),
  devis: document.getElementById("devisPanel"),
  team: document.getElementById("teamPanel"),
  site: document.getElementById("sitePanel"),
};

const navButtons = [...document.querySelectorAll(".nav-item")];
const panelTitle = document.getElementById("panelTitle");
const panelDescription = document.getElementById("panelDescription");

const descriptions = {
  dashboard: "Vue synthétique de l’activité",
  missions:
    "Suivez le statut des convoyages, attribuez les chauffeurs et déclenchez les actions",
  articles: "Pilotez les services affichés sur le site et leurs tarifs",
  devis: "Répondez aux demandes client issues du formulaire de devis du site public",
  team: "Gérez vos chauffeurs, disponibilités et dernières missions",
  site: "Synchronisez l’ensemble des contenus vers le site public",
};

const notification = document.getElementById("notification");
let notificationTimeout;

function showNotification(message, duration = 2500) {
  notification.textContent = message;
  notification.classList.add("visible");
  clearTimeout(notificationTimeout);
  notificationTimeout = setTimeout(() => {
    notification.classList.remove("visible");
  }, duration);
}

function setActivePanel(panel) {
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.panel === panel);
  });

  Object.entries(panels).forEach(([key, element]) => {
    element.classList.toggle("hidden", key !== panel);
  });

  panelTitle.textContent =
    navButtons.find((btn) => btn.dataset.panel === panel)?.textContent.trim() ??
    "";
  panelDescription.textContent = descriptions[panel] || "";
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActivePanel(btn.dataset.panel);
  });
});

document.getElementById("refreshBtn").addEventListener("click", () => {
  showNotification("Statistiques rafraîchies !");
});

document.getElementById("newMissionBtn").addEventListener("click", () => {
  showNotification("Module de création de mission à développer.");
});

document.getElementById("missionsSyncBtn").addEventListener("click", () => {
  showNotification("Synchronisation des missions avec le site client…");
});

document.getElementById("siteSyncBtn").addEventListener("click", () => {
  showNotification("Le site public est à jour (simulation).");
});

const missionData = [
  {
    ref: "CP-2025-087",
    client: "Mercedes France",
    type: "Convoyage premium",
    driver: "J. Martin",
    status: "En briefing",
    date: "09/11/2025",
  },
  {
    ref: "CP-2025-088",
    client: "Tesla Fleet",
    type: "Convoyage double",
    driver: "N. Leroy",
    status: "En route",
    date: "10/11/2025",
  },
  {
    ref: "CP-2025-089",
    client: "BMW Rent",
    type: "Navette retour",
    driver: "C. Bernard",
    status: "Assignée",
    date: "11/11/2025",
  },
];

const missionsTableBody = document.querySelector("#missionsTable tbody");
missionsTableBody.innerHTML = missionData
  .map(
    (mission) => `
      <tr>
        <td>${mission.ref}</td>
        <td>${mission.client}</td>
        <td>${mission.type}</td>
        <td>${mission.driver}</td>
        <td>${mission.status}</td>
        <td>${mission.date}</td>
        <td><button class="btn secondary">Détails</button></td>
      </tr>
    `
  )
  .join("");

const defaultServices = [
  {
    name: "Convoyage premium",
    sku: "CPREM-001",
    price: 320,
    description:
      "Chauffeur dédié, protection intégrale, prise en charge VIP à domicile.",
  },
  {
    name: "Convoyage express",
    sku: "CPREM-EXP",
    price: 240,
    description: "Convoyage sécurisé en 24h, suivi GPS lien client inclus.",
  },
  {
    name: "Convoyage international",
    sku: "CPREM-INT",
    price: 540,
    description:
      "Formalités transfrontalières, escorte logistique, reporting détaillé.",
  },
];

const articlesTableBody = document.querySelector("#articlesTable tbody");

function renderServices(services) {
  articlesTableBody.innerHTML = services
    .map(
      (service) => `
        <tr>
          <td>${service.name}</td>
          <td>${service.sku}</td>
          <td>${service.price.toLocaleString("fr-FR", {
            style: "currency",
            currency: "EUR",
          })}</td>
          <td>
            <button class="btn secondary" data-service="${service.sku}">
              Modifier
            </button>
          </td>
        </tr>
      `
    )
    .join("");
}

renderServices(defaultServices);

document.getElementById("articleForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const service = Object.fromEntries(formData.entries());
  service.price = Number(service.price);
  showNotification(
    `Service « ${service.name} » enregistré (démo, non sauvegardé).`
  );
  event.currentTarget.reset();
});

const devisSamples = [
  {
    date: "08/11/2025",
    name: "Laura G.",
    email: "laura.G@fleetpro.fr",
    type: "Convoyage express",
    status: "À traiter",
  },
  {
    date: "07/11/2025",
    name: "Armand L.",
    email: "alotremont@leaseauto.eu",
    type: "Convoyage premium",
    status: "En attente retour",
  },
  {
    date: "07/11/2025",
    name: "Sarah M.",
    email: "smuller@premiumcar.fr",
    type: "Convoyage international",
    status: "Devis envoyé",
  },
];

const devisTableBody = document.querySelector("#devisTable tbody");
devisTableBody.innerHTML = devisSamples
  .map(
    (devis) => `
      <tr>
        <td>${devis.date}</td>
        <td>${devis.name}</td>
        <td>${devis.email}</td>
        <td>${devis.type}</td>
        <td>${devis.status}</td>
        <td><button class="btn secondary">Répondre</button></td>
      </tr>
    `
  )
  .join("");

const teamSamples = [
  {
    name: "Julien Martin",
    speciality: "Convoyage luxe",
    availability: "Disponible",
    lastMission: "Tesla Fleet - 06/11",
  },
  {
    name: "Nina Leroy",
    speciality: "Convoyage express",
    availability: "En mission",
    lastMission: "Mercedes France - 04/11",
  },
  {
    name: "Samuel Deschamps",
    speciality: "Logistique internationale",
    availability: "Briefing",
    lastMission: "BMW Rent - 02/11",
  },
];

const teamTableBody = document.querySelector("#teamTable tbody");
teamTableBody.innerHTML = teamSamples
  .map(
    (member) => `
      <tr>
        <td>${member.name}</td>
        <td>${member.speciality}</td>
        <td>${member.availability}</td>
        <td>${member.lastMission}</td>
      </tr>
    `
  )
  .join("");

showNotification("Bienvenue dans l’espace admin !");

