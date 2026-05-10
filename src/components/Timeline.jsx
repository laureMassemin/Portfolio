import './Timeline.css';

const formation = [
  {
    date: '2026',
    title: 'TOEIC — 850 / 990',
    place: 'Anglais niveau B2 certifié',
    desc: 'Certification internationale en anglais professionnel.',
  },
  {
    date: '2023 — 2026',
    title: 'Licence Sciences du Numérique',
    place: 'Université Catholique de Lille — FGES',
    desc: 'Programmation, algorithmique, dev logiciel & web, BDD, systèmes, réseaux, cloud computing.',
  },
  {
    date: '2023',
    title: 'Baccalauréat Général — Mention Très Bien',
    place: 'Lycée Kernanec — Marcq-en-Barœul',
    desc: 'Spécialités : Mathématiques, Numérique et Sciences Informatiques.',
  },
];

const experiences = [
  {
    date: '2025 — 2026',
    title: 'Alternante — Développement web',
    place: 'Huggii · Roubaix',
    desc: "Développement de sites clients de la maquette à l'intégration. APIs REST et fichiers plats (PHP).",
  },
  {
    date: 'Juin 2025',
    title: 'Stagiaire Front-End',
    place: 'Vertbaudet · Tourcoing',
    desc: "Projet e-commerce complet de la conception à l'intégration. Optimisation UX.",
  },

  {
    date: '2024 — 2025',
    title: 'Responsable communication',
    place: 'DAYCLIC — Asso photo universitaire',
    desc: "Gestion com' & supports numériques, photographie lors d'événements, coordination d'équipe.",
  },
  {
    date: 'Juin 2024',
    title: 'Stagiaire Front-End',
    place: 'Vertbaudet · Tourcoing',
    desc: 'Intégration HTML/CSS/SCSS depuis maquettes Adobe XD sur site e-commerce multi-pays.',
  },
];

function TimelineCol({ heading, icon, dotColor, items }) {
  return (
    <div className="tl-col">
      <div className="tl-heading">
        <div className="tl-icon" style={{ background: icon }}>
          {heading[0]}
        </div>
        {heading}
      </div>
      {items.map((item, i) => (
        <div key={i} className="tl-entry">
          <div className={`tl-dot ${dotColor}`} />
          <div className="tl-body">
            <div className="tl-date">{item.date}</div>
            <div className="tl-title">{item.title}</div>
            <div className="tl-place">{item.place}</div>
            <p className="tl-desc">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Timeline() {
  return (
    <section className="section" id="parcours">
      <div className="section-header">
        <span className="section-tag">02 — Parcours</span>
        <h2 className="section-title">Formations & expériences</h2>
      </div>
      <div className="timelines">
        <TimelineCol
          heading="Formation"
          icon="var(--pink-light)"
          dotColor="dot-pink"
          items={formation}
        />
        <TimelineCol
          heading="Expériences"
          icon="var(--green-light)"
          dotColor="dot-green"
          items={experiences}
        />
      </div>
    </section>
  );
}
