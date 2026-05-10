import './Skills.css';

const clusters = [
  {
    name: 'Web Front-End',
    skills: [
      { label: 'HTML', level: '' },
      { label: 'CSS / SCSS', level: '' },
      { label: 'JavaScript', level: '' },
      { label: 'React', level: '' },
      { label: 'Vue.js', level: '' },
      { label: 'Next.js', level: '' },
      { label: 'TypeScript', level: '' },
      { label: 'Tailwind CSS', level: '' },
    ],
  },
  {
    name: 'Back-End',
    skills: [
      { label: 'Node.js', level: '' },
      { label: 'PHP', level: '' },
      { label: 'Symfony', level: '' },
      { label: 'API REST', level: '' },
      { label: 'SQL', level: '' },
    ],
  },
  {
    name: 'Programmation',
    skills: [
      { label: 'Java', level: '' },
      { label: 'Python', level: '' },
      { label: 'C / C++', level: '' },
      { label: 'C#', level: '' },
      { label: 'Haskell', level: '' },
      { label: 'TypeScript', level: '' },
    ],
  },
  {
    name: 'Autres',
    skills: [
      { label: 'Git', level: '' },
      { label: 'UML', level: '' },
      { label: 'Algorithmique', level: '' },
      { label: 'Cloud computing', level: '' },
      { label: 'Design UI', level: '' },
      { label: 'Adobe XD', level: '' },
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-header">
        <span className="section-tag">03 — Skills</span>
        <h2 className="section-title">
          Mes <em className="italic-pink">compétences</em>
        </h2>
      </div>
      <div className="skills-clusters">
        {clusters.map((c) => (
          <div key={c.name} className="skill-cluster">
            <div className="cluster-name">{c.name}</div>
            <div className="skill-pills">
              {c.skills.map((s) => (
                <span key={s.label} className={`skill-pill ${s.level}`}>
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
