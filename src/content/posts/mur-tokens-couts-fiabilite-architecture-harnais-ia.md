---
title: "Le mur des tokens, des coûts et de la fiabilité : pourquoi l'architecture du harnais bat le changement de modèle"
description: "Les tokens coûtent moins cher à l'unité, pourtant les factures d'agents explosent et la fiabilité chute en production. Voici pourquoi le vrai levier d'ingénierie se joue dans le harnais : graphes de code, appels d'outils programmatiques, routage de modèles et métrique pass^k."
pubDate: 2026-12-23
lang: "fr"
category: "ai"
categories: ["ai", "tools"]
tags: ["ai-engineering", "agent-harness", "software-factory", "cost-optimization", "evals"]
draft: false
featured: true
popular: true
translationSlug: "token-cost-reliability-wall-harness-architecture"
---

Changer de modèle d'IA chaque lundi ne rendra pas votre Software Factory plus fiable ni moins chère.

Fin décembre 2026, les annonces s'enchaînent à une vitesse folle : Gemini Helium réduit de plus de 40 % les tokens de sortie, Claude Sonnet 5.6 et Opus 5.6 progressent à prix inchangé, et GPT-6.3 Astra pousse les boucles agentiques encore plus loin. Pourtant, sur le terrain, les équipes qui déploient des agents de code frappent toutes le même mur : **la facture s'emballe alors que la prévisibilité en production reste fragile.**

Ce n'est pas un problème de modèle. C'est un problème de harnais.

## Pourquoi les factures explosent alors que le token baisse

Un chatbot répond en un aller-retour. Un agent autonome travaille en boucle : il explore le dépôt, lit des fichiers, propose un diff, lance les tests, échoue, relit l'erreur et recommence.

Dans une session avec état, **chaque tour ré-envoie l'historique cumulé**. Au tour 12, vous payez de nouveau les lectures de fichiers des tours 1 à 11.

Deux constats récents chiffrent précisément cette dérive :

- **Le gaspillage d'exploration** : d'après l'équipe Google Cloud derrière Spanner Code Graph (`SpannerCG`, publié le 19 décembre 2026), les agents de code brûlent **40 % à 60 %** de leurs tours de conversation et de leur budget de tokens uniquement à chercher où se trouve le code pertinent via des `grep`, des `find` et des lectures complètes de fichiers.
- **L'effet Jevons sans gouvernance** : selon une enquête de Bain & Company publiée fin novembre 2026 auprès de 150 directeurs financiers de grandes entreprises, **77 %** ont subi des coûts d'agents IA imprévus. Plus révélateur encore : seuls **10 %** suivent la quasi-totalité de ces dépenses dans un reporting formel, et à peine **17 %** ont mis en place des coupe-circuits automatiques quand un agent boucle.

Chez Aiven, l'usage interne de l'IA a bondi d'un facteur **30** pour **5×** plus de pull requests fusionnées par ingénieur. Résultat : la facture doublait tous les deux mois, même avec des modèles de plus en plus abordables.

> Tant que vous traitez un agent comme une boîte noire facturée à la boucle, chaque gain de prix au million de tokens est immédiatement absorbé par des boucles plus longues.

## Quatre leviers concrets d'architecture de harnais

Sortir du bricolage consiste à déplacer l'intelligence du simple *prompt* vers l'infrastructure qui entoure le modèle. Quatre mécanismes font aujourd'hui la différence.

### 1. Remplacer la recherche brute par un graphe de code

Laisser un agent fouiller un dépôt de 500 fichiers à coups de `grep` coûte cher en tokens et en latence. L'alternative est de lui exposer la structure du code sous forme de graphe interrogeable via MCP (*Model Context Protocol*).

C'est exactement l'approche de **SpannerCG** (open-sourcé sous licence MIT par Google) : le dépôt est indexé une fois, le code source reste en local, et l'agent interroge les définitions de symboles, les graphes d'appels et les dépendances inter-dépôts. Dans les tests A/B internes menés sur des dépôts multi-fichiers, cette navigation structurée réduit jusqu'à **50 %** les tokens consommés et jusqu'à **65 %** le nombre d'appels d'outils.

À plus petite échelle, sur un SaaS solo ou un outil interne, le même principe s'applique dès le premier jour : un index architectural clair, des conventions strictes et un chargement progressif du contexte (`AGENTS.md`, skills ciblées) évitent à l'agent de relire tout le projet à chaque tâche.

### 2. Orchestrer les outils par le code (*Programmatic Tool Calling*)

Le schéma classique `modèle → appel d'outil → retour brut dans le contexte → modèle` engorge la fenêtre de contexte avec des payloads intermédiaires inutiles.

Avec le **Programmatic Tool Calling** (disponible dans la *Responses API* d'OpenAI), le modèle écrit un court script JavaScript exécuté dans un runtime V8 isolé — sans Node.js, sans accès réseau direct ni persistance disque. Ce script appelle plusieurs outils en parallèle, boucle, filtre un gros JSON et ne renvoie au modèle que la synthèse utile.

Moins d'allers-retours réseau, moins de bruit dans le contexte, et un coût par tâche nettement plus bas. C'est la logique même de l'ingénierie logicielle appliquée au pilotage d'outils : ne jamais faire raisonner un LLM à 10 $ le million de tokens sur du filtrage qu'une boucle de dix lignes exécute de façon déterministe.

### 3. Router les modèles selon la criticité, pas par ego

Utiliser le plus gros modèle frontière pour renommer une variable, lancer un linter ou vérifier un fichier de configuration revient à louer un architecte principal pour balayer le chantier.

Face à l'explosion de sa facture, Aiven n'a pas rationné ses développeurs. L'équipe a séparé les flux : les modèles frontières restent réservés à la planification et aux recherches complexes, tandis que les tâches routinières (lecture de fichiers, exécution de tests, premières passes de revue) basculent sur des modèles *open-weight* bien moins coûteux. Bilan : **80 %** de baisse de dépense chez les utilisateurs les plus intensifs, sans freiner la livraison.

C'est exactement la raison pour laquelle, sur mes propres outils, j'ai conçu **MonoShell-harness** (mon harnais CLI Python mono-outil) autour d'adaptateurs HTTP minimalistes sans SDK lourd, capables de router d'OpenAI, Anthropic ou Gemini vers un modèle local Ollama selon le besoin. Et dans **agy-factory**, les tâches à faible risque empruntent un mode `--fast` court, alors que les changements critiques passent par le pipeline complet à 6 étapes (`intake → research → plan → execute → evaluate → ship`) avec verrous de qualité (`ratchet`) et suivi d'échecs répétés (`scorecard`).

### 4. Mesurer la consistance avec `pass^k`, pas `pass@k`

Sur un benchmark statique, on regarde souvent `pass@k` : la probabilité que l'agent réussisse **au moins une fois** en $k$ essais. C'est flatteur pour une démo, mais trompeur pour une mise en production.

En environnement réel, la métrique qui compte est **`pass^k`** (popularisée par $\tau$-bench et reprise par Anthropic dans ses guides d'évaluation) : la probabilité que l'agent réussisse **tous les $k$ essais consécutifs** sur la même tâche. Mathématiquement, si un agent réussit 85 % du temps sur un essai isolé, la probabilité qu'il réussisse 8 fois d'affilée tombe déjà autour de **27 %** ($0{,}85^8$).

Pour remonter ce plancher, il faut entourer le modèle d'assertions déterministes :

1. **Actions typées sans shell libre** : remplacer `bash -c` ou `shell=True` par un plan d'actions typé et confiné au workspace (comme le moteur `ShellPlan` dans `MonoShell-harness`).
2. **Vérification de l'état final** : juger un agent sur le passage réel des tests (`pytest`, `node --test`, Playwright), du typage et du linter, jamais sur son résumé textuel.
3. **Garde-fou budgétaire explicite** : borner le nombre de tours, détecter les boucles d'échecs répétées et basculer en état bloqué (`--blocked`) plutôt que de laisser l'agent brûler des crédits à l'infini.

## Checklist pour auditer votre harnais cette semaine

Avant d'ajouter un énième abonnement ou de changer de modèle, posez ces quatre questions à votre workflow :

- **Combien de tours votre agent passe-t-il simplement à chercher des fichiers ?** Si vous dépassez 30 % du budget sur l'exploration, structurez votre dépôt et indexez les symboles.
- **Vos tâches routinières passent-elles encore par votre modèle le plus cher ?** Séparez la planification (modèle fort) de l'exécution mécanique (modèle rapide ou local).
- **Vos appels d'outils filtrent-ils les données avant de les injecter dans le prompt ?** Agrégez côté runtime plutôt que de polluer l'historique.
- **Avez-vous une métrique de stabilité sur plusieurs exécutions et un plafond de coût ?** Sans tests déterministes et sans limite de tours, la vitesse de génération devient juste une façon plus rapide d'accumuler de la dette.

La bataille de 2027 n'opposera pas le modèle A au modèle B. Elle opposera les équipes qui bricolent des prompts à celles qui construisent des **harnais disciplinés, observables et bornés**.

### Sources

- Google Cloud Blog (19 déc. 2026) — [Cut AI coding agent token costs with code graphs on Spanner](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) et dépôt [cloudspannerecosystem/spannercg](https://github.com/cloudspannerecosystem/spannercg)
- Bain & Company (nov. 2026) — [AI Agents Are Spending. Are CFOs in Control?](https://www.bain.com/insights/ai-agents-are-spending-are-cfos-in-control/)
- The New Stack / Aiven (déc. 2026) — [Tokens Got Cheaper. Your AI Bill Didn't](https://thenewstack.io/webinar/tokens-got-cheaper-your-ai-bill-didnt/)
- OpenAI Platform — [Programmatic Tool Calling (Responses API / Agents API)](https://platform.openai.com)
- Anthropic Research — [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
