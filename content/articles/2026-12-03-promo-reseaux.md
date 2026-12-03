# Promotion Réseaux — Les usines de logiciel et le piège de la boîte noire

Article associé : https://karimgamin2000-beep.github.io/posts/usines-de-logiciel-piege-boite-noire/

---

## LinkedIn (FR)

Un seul prompt.
Une Pull Request livrée avec 23 tests passés, zéro erreur de lint et des captures d'écran desktop/mobile. Sans écrire une seule ligne de code.

C'est la promesse des **Software Factories** : des agents spécialisés (Architecte → Builder → Reviewer) qui prennent un besoin et livrent la feature prête à être fusionnée.

Sur le papier, c'est impressionnant.
Dans la pratique, c'est souvent là que le piège se referme :

1. **Atrophie des compétences** : dans 99 % des cas, plus personne ne relit le code dès que les tests sont verts. On finit par déléguer son jugement au modèle.
2. **Effet boîte noire** : le code et les règles des agents évoluent. Le jour où la stack change ou qu'un bug subtil passe en prod, plus personne ne sait ouvrir le capot.
3. **Explosion des tokens** : enchaîner planification, génération, tests et captures multi-agents pour une application simple coûte une fortune en contexte.

Une usine que personne ne comprend n'est pas un gain de productivité. C'est une dette qui attend son heure.

C'est justement pour aller à contre-courant de cette approche « boîte noire » que j'ai créé **a software factory** (https://a-software-factory.vercel.app) : tirer le maximum des workflows IA autonomes, tout en gardant une architecture explicite, maîtrisée et observable en temps réel.

Dans mon nouvel article, je détaille les 3 pièges à éviter et les 4 règles pour garder le contrôle :
- dimensionner l'usine au vrai niveau de complexité ;
- auditer la config des agents comme du code de prod ;
- échantillonner les diffs critiques (auth, données, API) ;
- mesurer le coût réel par fonctionnalité, pas juste les PR ouvertes.

À lire ici : https://karimgamin2000-beep.github.io/posts/usines-de-logiciel-piege-boite-noire/

#SoftwareFactory #AIEngineering #DevCulture #AIAgents #CleanCode

---

## X / Twitter — Thread (FR)

**1/5**
Un seul prompt → une PR complète avec 23 tests verts et des captures d'écran, sans toucher au clavier.

La promesse des Software Factories fait rêver. Mais mal pilotée, elle fabrique surtout des développeurs qui ne savent plus ouvrir le capot.

Voici les 3 pièges à éviter 🧵👇

**2/5**
Piège 1 : l'atrophie des compétences.

Quand l'agent Builder écrit le code et ses propres tests, 99 % des gens ne relisent plus les diffs.

On cesse de déboguer, on fait confiance au modèle par défaut… jusqu'au bug subtil qui passe entre les mailles.

**3/5**
Piège 2 : la boîte noire.

Les standards changent, les frameworks évoluent. Si personne n'inspecte ni le code généré ni la config des agents (`.claude/agents/`), l'usine devient impossible à maintenir quand elle casse.

La vitesse du jour 1 se paie au mois 6.

**4/5**
Piège 3 : l'économie des tokens.

Planification + génération + tests + revue + captures = une facture astronomique en tokens.

Monter une usine multi-agents pour une petite app ou un MVP, c'est sortir une chaîne industrielle pour assembler un tabouret.

**5/5**
La règle simple : une Software Factory amplifie un ingénieur qui comprend son système, elle ne le remplace pas.

C'est exactement l'approche de **a software factory** (https://a-software-factory.vercel.app) : architecture explicite, zéro boîte noire.

Les 4 garde-fous complets dans l'article :
https://karimgamin2000-beep.github.io/posts/usines-de-logiciel-piege-boite-noire/
