import './Projects.css';

const projects = [
  {
    color: 'pink',
    year: 'Juin 2025 · Stage · Vertbaudet',
    name: 'E-commerce',
    desc: "Développement d'un projet e-commerce de A à Z : conception, intégration, optimisation UX.",
    techs: ['HTML', 'CSS', 'SCSS', 'JavaScript'],
    tape: 'rgba(244,160,181,0.7)',
    link: 'https://www.vertbaudet.fr/',
  },
  {
    color: 'green',
    year: '2025-2026 · Alternance · Huggii',
    name: 'Sites multi-clients',
    desc: "Développement de sites pour différents clients, de la maquette à l'intégration avec APIs REST.",
    techs: ['PHP', 'API REST', 'HTML', 'CSS', 'SHOPIYFY'],
    tape: 'rgba(168,216,184,0.7)',
    link: 'https://www.huggii.com/pages/nos-realisations',
  },
  {
    color: 'lavender',
    year: '2026 · Académique · Projet Gaming',
    name: 'KitchenRush',
    desc: "Développement d'un jeu de gestion de restaurant.",
    techs: ['Unity', 'C#'],
    tape: 'rgba(200,170,240,0.7)',
    link: 'https://github.com/laureMassemin/KitchenRush',
  },
  {
    color: 'lavender',
    year: '2026 · Académique · Conception de logiciel',
    name: 'Emootion',
    desc: "Développement d'une application musicale basée sur les émotions.",
    techs: ['Python', 'HTML', 'CSS', 'JavaScript'],
    tape: 'rgba(200,170,240,0.7)',
    link: 'https://github.com/laureMassemin/Emootion_SL',
  },
  {
    color: 'peach',
    year: 'Perso · Création numérique',
    name: 'Design & UI',
    desc: "Projets personnels de design d'interfaces, exploration de nouvelles technos et création visuelle.",
    techs: ['Vue.js', 'Design', 'React', 'Flutter'],
    tape: 'rgba(255,180,150,0.7)',
    link: '#',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projets">
      <div className="section-header">
        <span className="section-tag">01 — Projets</span>
        <h2 className="section-title">Ce que j'ai réalisé</h2>
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <a
            key={i}
            href={p.link}
            className={`proj-card proj-card--${p.color}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="proj-tape" style={{ background: p.tape }} />
            <div className="proj-year">{p.year}</div>
            <div className="proj-name">{p.name}</div>
            <p className="proj-desc">{p.desc}</p>
            <div className="proj-techs">
              {p.techs.map((t) => (
                <span key={t} className="tech">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
