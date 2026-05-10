import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="tape-strip" />

      <div className="hero-inner">
        <div className="hero-left">
          <span className="hero-label">Étudiante en Informatique / logiciel</span>
          <h1 className="hero-name">
            Laure
            <br />
            <span className="pink-italic">Massemin</span>
          </h1>
          <p className="hero-sub">
            Étudiante en sciences du numérique, passionnée par la conception d'interfaces et le
            développement web.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn-main">
              Me contacter
            </a>
            <a href="#projets" className="btn-sec">
              Voir mes projets
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="sticker sticker-pink">
            <span className="sticker-label">Formation</span>
            <span className="sticker-val">Licence Num.</span>
          </div>
          <div className="sticker sticker-green">
            <span className="sticker-label">Anglais</span>
            <span className="sticker-val">TOEIC 850/990</span>
          </div>
          <div className="sticker sticker-yellow">
            <span className="sticker-label">Dispo</span>
            <span className="sticker-val">Alternance !</span>
          </div>
        </div>
      </div>
    </section>
  );
}
