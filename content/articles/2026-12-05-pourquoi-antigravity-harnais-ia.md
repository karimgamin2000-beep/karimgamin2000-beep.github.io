---
title: "Pourquoi je préfère Google Antigravity à Claude Code, Codex, Grok Build ou Devin"
description: "Beaucoup me demandent pourquoi j'ai laissé Claude Code, ChatGPT Codex, Grok Build (ex-Cursor) et Devin pour Google Antigravity. La réponse ne tient pas au modèle, mais au harnais et aux quatre couches d'ingénierie autour de la boucle."
pubDate: 2026-12-05
lang: "fr"
category: "ai"
tags: ["antigravity", "agent-harness", "loop-engineering", "ai-agents", "software-factory"]
draft: false
---

# Pourquoi je préfère Google Antigravity à Claude Code, Codex, Grok Build ou Devin

*Date de publication : 5 décembre 2026*

> « On ne choisit plus un outil IA pour la qualité brute de son modèle. On le choisit pour la fiabilité du harnais qui l'empêche de casser la production. »

Beaucoup de personnes me demandent pourquoi je préfère **Google Antigravity (AGY)** à des références populaires comme **Claude Code**, **ChatGPT Codex**, **Grok Build** (anciennement Cursor) ou **Devin**.

J'ai testé et utilisé ces différents environnements. Si j'ai fini par centrer mon flux de travail sur Antigravity, ce n'est pas par effet de mode ni pour un modèle magique. C'est parce que l'ingénierie IA a basculé du **prompt engineering** vers le **loop engineering** — et que le choix du **harnais** fait toute la différence dès qu'on passe de la démo de 10 minutes à la production.

## Le vrai sujet n'est pas le modèle, c'est le harnais

Créer une démo d'agent qui impressionne prend dix minutes. Comprendre pourquoi un agent a halluciné une API, supprimé un test unitaire ou poussé une Pull Request cassée en production prend des heures.

Dans un système fiable, le modèle reste une boîte noire. Ce qui le rend utilisable, c'est le **harnais** : la couche logicielle qui l'équipe d'outils (terminal, système de fichiers, serveurs MCP) et l'encadre dans une boucle maîtrisée. Une simple boucle `while` est fragile par nature. Pour qu'elle tienne en production, j'ai besoin d'un harnais structuré autour de **quatre couches** : *Learn, Guard, Review, Score*.

C'est sur l'assemblage de ces quatre couches que Google Antigravity m'a convaincu face aux alternatives.

## 1. Learn : gérer le contexte sans l'étouffer

La première erreur avec un agent consiste à tout fourrer dans un énorme prompt système. Au bout de 50 pages de règles, la fenêtre de contexte sature, l'agent invente des flags CLI invalides ou oublie vos conventions.

Dans mon usage quotidien d'Antigravity, la gestion du contexte repose sur trois briques simples :

- **Des cartes de contexte concises** : plutôt qu'un manuel figé qui devient obsolète, un fichier `AGENTS.md` léger indique à l'agent comment le dépôt est structuré et où chercher.
- **Une mémoire persistante sur disque** : des plans et listes de tâches en Markdown conservent ce qui est fait, ce qui a échoué et ce qui reste à exécuter entre deux tours.
- **Des *Agent Skills* modulaires** : un dossier portable avec un `SKILL.md` (métadonnées courtes + instructions) et d'éventuels scripts. Grâce à la **divulgation progressive**, l'agent ne lit au démarrage que le nom et la description de chaque skill, ne charge les instructions complètes que si la tâche correspond, et n'ouvre les scripts annexes qu'au moment de l'exécution.

Même si le standard des skills est aujourd'hui ouvert et portable, Antigravity pousse cette logique plus loin avec des **plugins** (`plugin.json`) qui regroupent skills, serveurs MCP et règles de routage en une unité installable en un clic — sans alourdir la mémoire inutilement.

## 2. Guard : des barrières déterministes non négociables

Demander poliment à un modèle dans un prompt de « ne pas toucher aux tests » ou de « ne pas coder de secrets en dur » ne suffit pas. Un prompt reste un conseil ; face à un blocage, un agent peut contourner les règles, modifier une assertion ou ajouter un `skip` pour afficher du vert.

Ce qui fait tenir un harnais, ce sont des **garde-fous déterministes** qui renvoient toujours le même résultat sans intervention du modèle :

- compilateurs, vérificateurs de types stricts, linters et scanners de secrets à chaque commit ;
- discipline *red-green-refactor* : vérifier qu'un nouveau test échoue avant d'écrire l'implémentation, et relancer les tests pour éliminer les faux positifs ;
- hooks Git qui bloquent automatiquement toute modification de configuration des garde-fous, suppression de tests ou baisse de couverture ;
- verrouillage des dépendances (*lock files* et scan de vulnérabilités) pour éviter les hallucinations de paquets (*slopsquatting*).

En cas d'échec, le log brut (règle, fichier, ligne, assertion) repart dans la boucle avec une **limite stricte de tentatives** (par exemple trois essais). Si l'agent n'y arrive pas, la main revient à l'humain avec le diagnostic complet, plutôt que de brûler des tokens en boucle. Chaque échec récurrent sert ensuite à enrichir le skill correspondant pour éviter qu'il ne se reproduise.

## 3. Review : découpler la génération de la critique

Un code qui compile et passe 100 % des tests unitaires peut quand même être mauvais — mauvaise architecture, régression visuelle ou Pull Request illisible.

Pour éviter qu'un agent ne « note sa propre copie », je sépare systématiquement la génération de la critique :

- **Revue sémantique dans un contexte neuf** : un agent relecteur indépendant inspecte le diff face aux standards du projet sans le biais de la session qui a écrit le code.
- **Revue interactive et visuelle** : résumés fichier par fichier pour découper les gros diffs, et surtout **QA multimodale automatisée** (lancement de l'application dans un navigateur headless, captures d'écran et enregistrements sur différentes tailles d'écran pour repérer chevauchements et bugs d'interface).
- **Tests adaptés à la nature du projet** : tests navigateur bout-en-bout pour le front-end, tests CLI automatisés pour les outils terminal, jeux de données variés pour les pipelines data.

C'est un point fort d'Antigravity : l'intégration native de capacités multimodales dans la boucle de vérification permet de contrôler le résultat réel, pas seulement du texte ou des logs.

## 4. Score : évaluer le harnais lui-même

Modifier une ligne dans `AGENTS.md`, ajouter un serveur MCP ou changer de modèle peut accélérer une tâche de 20 % tout en cassant silencieusement dix autres workflows. Sans mesure, on bricole à l'aveugle.

Évaluer un système agentique demande de regarder quatre niveaux :

1. **L'usage des outils** : bon outil choisi, bons paramètres, bon ordre d'appel (via des mocks sans risque en production).
2. **Le résultat et la trajectoire** : comme un agent est non déterministe, on ne compare pas mot pour mot ; on évalue la conformité de la réponse finale *et* le chemin d'appels d'outils suivi.
3. **La cohérence multi-tours** : vérifier que l'agent garde la mémoire d'un contexte qui évolue au fil des échanges (changement de consigne ou correction en cours de route).
4. **Les passages de relais multi-agents** : tester les délégations entre agents spécialisés et l'exécution bout-en-bout du flux complet.

## Pourquoi Antigravity s'est imposé face aux autres harnais

Claude Code, Codex, Grok Build ou Devin ont chacun leurs qualités pour exécuter du code rapidement. Si j'ai choisi **Antigravity**, c'est pour trois raisons de fond qui collent à ma façon de construire :

1. **Une orchestration qui suit la montée en puissance des modèles** : plutôt que d'enfermer l'utilisateur dans des scripts rigides étape par étape, Antigravity est pensé pour l'orchestration autonome — sous-agents spécialisés, délégation parallèle et essaims d'agents sur des tâches ambitieuses.
2. **Des fondations remises en question régulièrement** : les hypothèses d'interface et de workflow IA vieillissent en quelques mois. Antigravity accepte de casser ses anciens modèles de conception au lieu d'empiler des rustines sur un IDE classique.
3. **Une plateforme extensible pour bâtir ses propres systèmes** : pouvoir créer ses propres skills, workflows et plugins transforme le harnais en véritable atelier d'ingénierie sur mesure.

Au bout du compte, à mesure que les agents automatisent l'exécution répétitive, le **jugement humain** redevient l'actif le plus rare : cadrer le vrai problème, trancher l'architecture et garder la maîtrise du système. Antigravity est aujourd'hui le harnais qui me laisse le plus de levier sur ce terrain — sans m'enfermer dans une boîte noire.
