import './Contact.css'

const links = [
  { label: 'Email', value: 'laure.massemin@gmail.com', href: 'mailto:laure.massemin@gmail.com' },
  { label: 'Téléphone', value: '+33 7 68 30 67 53', href: 'tel:+33768306753' },
  { label: 'LinkedIn', value: 'Laure Massemin', href: '#' },
  { label: 'GitHub', value: 'Laure Massemin', href: '#' },
]

const passions = [
  'Rigueur & persévérance',
  'Esprit d\'équipe',
  'Curiosité intellectuelle',
  'Création numérique & design',
  'Photographie',
  'Musique',
]

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-left">
        <div className="contact-big">
          On se<br />
          connecte <span className="pink">?</span>
        </div>
        <p className="contact-note">
          Disponible pour des opportunités de Master ou des projets web.
          N'hésite pas à me contacter !
        </p>
        <div className="contact-links">
          {links.map(l => (
            <a key={l.label} href={l.href} className="contact-link">
              <span className="contact-link-label">{l.label}</span>
              {l.value}
            </a>
          ))}
        </div>
      </div>

      <div className="contact-right">
        <div className="doodle-board">
          <div className="doodle-title">Ce qui me définit</div>
          <ul className="doodle-list">
            {passions.map(p => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
