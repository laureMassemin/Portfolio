import './Marquee.css'

const items = [
  'HTML', 'CSS / SCSS', 'JavaScript', 'Vue.js', 'PHP', 'Symfony',
  'Java', 'Python', 'SQL', 'Adobe XD', 'C / C++', 'Haskell', 'API REST',
]

export default function Marquee() {
  const repeated = [...items, ...items]
  return (
    <div className="marquee-bar">
      <div className="marquee-inner">
        {repeated.map((item, i) => (
          <span key={i} className="marquee-item">✦ {item}</span>
        ))}
      </div>
    </div>
  )
}
