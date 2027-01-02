# Ligne éditoriale & Style de rédaction — Blog KAK

> **À lire impérativement avant de rédiger ou générer tout nouvel article.**

---

## 1. Positionnement & Thématiques
- **Auteur** : Konaté Abdoul Karim (KAK) — ingénieur IA & robotique, bâtisseur produit.
- **Sujets de prédilection** : Software Factories IA, agents autonomes de codage, architecture logicielle à l'ère de l'IA, fiabilité, boucles de rétroaction, culture d'ingénierie, outils développeurs.
- **Fil rouge** : passer d'une logique « copilote / artisanal » à une logique d'architecture et de systèmes fiables autour des agents.

---

## 2. Ton & Voix (« Direct et qualitatif »)
- **Aller droit au but** : poser la thèse ou le constat dès les premières lignes. Pas d'introduction molle ni de « Dans le monde en constante évolution de la tech… ».
- **Texte étoffé et véritablement développé (zéro survol)** : chaque section numérotée (`## 1.`, `## 2.`, etc.) doit aller au bout de son idée avec de vrais paragraphes rédigés — pas juste deux lignes d'accroche suivies d'une liste à puces. Pour chaque point clé, expliquer le **pourquoi**, le **comment concret** (scénario terrain, exemple précis ou contre-exemple), la **limite ou tension** réelle, et la **conséquence pratique** pour le lecteur. Viser **1 200 à 2 200 mots** pour un article d'analyse (et davantage pour un tutoriel complet).
- **Zéro blabla inutile** : chaque paragraphe doit apporter une idée, un fait, un exemple ou une règle actionnable. Couper tout remplissage. Densité ≠ brièveté superficielle : préférer la profondeur utile aux résumés pressés.
- **Phrases nettes et percutantes** : privilégier les phrases courtes ou moyennes, actives, assumées.
- **Pas de name-dropping répétitif** : ne pas citer un auteur à chaque paragraphe (« X dit que… », « Y explique que… »). S'approprier les idées dans le corps du texte, et regrouper les références proprement dans une section `### Sources` en fin d'article (ou une mention sobre et ponctuelle si nécessaire).

---

## 3. Style & Mise en forme
- **Parenthèses dosées avec parcimonie** : ni zéro absolu, ni surcharge à chaque phrase. N'utiliser les parenthèses que lorsqu'elles servent vraiment à faire la part des choses (préciser un terme anglais clé, donner un exemple concret utile).
- **Structure lisible** :
  - Titres `##` clairs, orientés problème ou principe.
  - Listes à puces ou numérotées courtes pour les énumérations, critères ou étapes.
  - Citations `>` et mise en gras `**...**` réservées aux phrases-clés à retenir.
- **Exemples concrets & chiffrés** : préférer des cas réels (Stripe Minions, Ramp Inspect, Bun 1.4, etc.) aux généralités abstraites.
- **Texte étoffé mais dense** : un article doit être suffisamment garni et développé pour avoir du poids, sans jamais diluer le propos.

---

## 4. Workflow de rédaction & publication
1. **Brouillon & Archive FR** :
   - Rédiger et itérer d'abord dans `content/articles/YYYY-MM-DD-slug-fr.md` (avec `pubDate` et contenu en français).
   - Mettre à jour `content/articles/README.md` avec la date, le titre et le lien.
2. **Publication sur le blog Astro** :
   - Créer les deux versions bilingues dans `src/content/posts/` :
     - `slug-fr.md` (`lang: "fr"`, `translationSlug: "slug-en"`)
     - `slug-en.md` (`lang: "en"`, `translationSlug: "slug-fr"`)
   - Respecter le schéma de `src/content.config.ts` (`title`, `description`, `pubDate`, `lang`, `category`, `tags`, `draft: false`, `featured`, `popular`, `translationSlug`).
   - Vérifier le build local avec `npm run build`.
   - Pousser sur `main` pour déclencher le déploiement GitHub Pages (`.github/workflows/deploy.yml`).
3. **Promotion réseaux (LinkedIn & X)** :
   - Rédiger en français, dans le même ton direct, avec le lien vers l'article publié sur `https://karimgamin2000-beep.github.io/posts/<slug-fr>/`.
   - **LinkedIn** : un post structuré, direct, prêt à publier.
   - **X / Twitter** : privilégier un **thread** (plusieurs tweets à la suite, aérés et percutants) plutôt qu'un tweet unique tassé, dès que le sujet le mérite.
