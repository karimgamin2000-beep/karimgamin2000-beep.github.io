# Blog de Karim (`KAK`) — Ingénierie IA & Outils de développement

Blog technique bilingue (**FR / EN**) de **Konaté Abdoul Karim** (Computer Science à l'IIT, Côte d'Ivoire — IA, Data, Robotique & Software Factories). Notes de terrain, architectures d'agents autonomes et retours d'expérience sans blabla.

**Site en ligne :** https://karimgamin2000-beep.github.io/

---

## Positionnement & Thématiques

- **Software Factories IA & Loop Engineering** : passer d'une logique « copilote » à des systèmes fiables autour des agents (harnais, garde-fous déterministes, revues multimodales, évaluation).
- **Outils & Culture d'ingénierie** : workflows modernes, qualité de code, dette technique et positionnement développeur.
- **Ligne éditoriale** : ton direct, structuré et concret — détaillée dans [EDITORIAL.md](./EDITORIAL.md) et indexée dans [content/articles/README.md](./content/articles/README.md).

---

## Architecture & Fonctionnalités

- **Stack** : Astro, Tailwind CSS v4 et Markdown / MDX (`src/content/posts/`), déployé automatiquement sur GitHub Pages via GitHub Actions.
- **Bilingue FR / EN** : articles liés par `translationSlug` avec filtrage par langue, recherche, tri et multi-catégories (`ai` / `tools`).
- **Découvrabilité & SEO** : cartes Open Graph dynamiques (`/og/*.png`), flux [RSS](https://karimgamin2000-beep.github.io/rss.xml), sitemap automatique et index pour LLMs ([llms.txt](https://karimgamin2000-beep.github.io/llms.txt) & [llms-full.txt](https://karimgamin2000-beep.github.io/llms-full.txt)).
- **Communauté & Mesure** : commentaires Giscus (GitHub Discussions) et analytics GoatCounter sans cookies.
- **Administration** : interface `/admin/` pour éditer et publier directement depuis le navigateur.

---

## Structure du dépôt

```text
karimgamin2000-beep.github.io/
├── content/articles/      # Brouillons FR et index chronologique
├── src/
│   ├── content/posts/     # Articles publiés (FR & EN)
│   ├── components/        # Composants UI (Header, PostCard, Giscus…)
│   ├── layouts/           # BaseLayout (SEO, JSON-LD, Open Graph)
│   ├── pages/             # Routes, /admin/, /og/*.png, /rss.xml, /llms.txt
│   └── config/site.ts     # Configuration globale
├── EDITORIAL.md           # Règles de rédaction et workflow
└── README.md
```

---

## Écosystème & Contact

- **Blog** : [karimgamin2000-beep.github.io](https://karimgamin2000-beep.github.io/)
- **Portfolio** : [karimgamin2000-beep.github.io/portfolio-me](https://karimgamin2000-beep.github.io/portfolio-me/)
- **Studio** : [a software factory](https://a-software-factory.vercel.app/)
- **GitHub** : [github.com/karimgamin2000-beep](https://github.com/karimgamin2000-beep)
- **LinkedIn** : [in/abdoul-karim-konate-15635b3b0](https://www.linkedin.com/in/abdoul-karim-konate-15635b3b0)
- **X** : [@Karimpromax1](https://x.com/Karimpromax1)
- **E-mail** : karimgamin2000@gmail.com
