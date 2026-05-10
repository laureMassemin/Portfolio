# Portfolio — Laure Massemin

Portfolio personnel en React, style scrapbook/rétro-typographique.

## 🚀 Lancer le projet

```bash
npm install
npm start
```

## 📁 Structure

```
src/
├── App.jsx                  # Composant racine
├── styles/
│   └── global.css           # Variables CSS, styles partagés, polices
└── components/
    ├── Nav.jsx / .css        # Menu minimaliste centré (sticky)
    ├── Hero.jsx / .css       # Section hero avec stickers
    ├── Marquee.jsx / .css    # Bandeau défilant des techs
    ├── Projects.jsx / .css   # Grille de 6 projets (cartes colorées)
    ├── Timeline.jsx / .css   # Double timeline Formation / Expériences
    ├── Skills.jsx / .css     # Clusters de compétences (fond crème)
    ├── Contact.jsx / .css    # Formulaire de contact + doodle board
    └── Footer.jsx / .css     # Pied de page
```

## 🎨 Palette

| Variable         | Valeur      | Usage                        |
|-----------------|-------------|------------------------------|
| `--paper`       | `#fdf8f2`   | Fond principal (crème/beige) |
| `--ink`         | `#1c1c1c`   | Texte et bordures            |
| `--pink`        | `#f4a0b5`   | Accents, stickers            |
| `--pink-dark`   | `#d94f6e`   | Hover, dates, highlights     |
| `--green`       | `#a8d8b8`   | Dots timeline expériences    |

## ✏️ Personnaliser

- **Projets** → `src/components/Projects.jsx` → tableau `projects`
- **Timeline** → `src/components/Timeline.jsx` → tableaux `formation` et `experiences`
- **Skills** → `src/components/Skills.jsx` → tableau `clusters`
- **Contact** → `src/components/Contact.jsx` → tableau `links` et `passions`
- **Couleurs** → `src/styles/global.css` → section `:root`
