---
title: "Arrête Obsidian et construis ton système Cerveau IA (Guide complet)"
description: "Pourquoi les outils de notes fermés cassent dès que tu ajoutes plusieurs agents IA — et comment bâtir un Second Cerveau portable sur Git (BrainIA / cc-workspace) avec les skills de Melvynx (kit-cerveau-ia)."
pubDate: 2026-12-14
lang: "fr"
category: "tools"
tags: ["second-brain", "ai-agents", "kit-cerveau-ia", "obsidian", "workflow"]
draft: false
featured: true
popular: true
translationSlug: "stop-obsidian-build-ai-brain-system"
---

Si tu utilises encore Obsidian comme centre de commande à l'ère des agents IA, tu vas vite te retrouver freiné. Dès que tu ajoutes un deuxième agent, une deuxième machine ou un collaborateur, une base locale pensée pour un seul humain montre ses limites.

Prends l'image du **garage de quartier** face à un **stand de Formule 1**. Un garage de quartier est rangé pour un seul mécano qui sait déjà où est chaque clé. Un stand de Formule 1 est conçu pour que toute une équipe de spécialistes change quatre pneus en deux secondes — plus vite, en parallèle et sans erreur.

Les agents IA fonctionnent exactement pareil. Pour passer à la vitesse Formule 1, il te faut un **système Cerveau IA**.

## Les 2 couches d'un Cerveau IA

Qu'on l'appelle `cc-workspace`, `BrainIA` ou `Second Cerveau`, ce système tient dans un simple dossier sur ton PC organisé en deux couches :

1. **L'agent qui bosse** : Claude Code, Codex, Antigravity — voire deux agents qui travaillent en même temps sur le même contexte.
2. **Une base de connaissance vivante** : un simple dépôt Git rempli de fichiers texte (`.md` : `AGENTS.md`, `About.md`, `Roadmap.md`, notes quotidiennes) synchronisé dans le cloud.

Parce que tout repose sur des fichiers texte, **ton cerveau ne reste pas coincé sur un seul ordinateur et ne dépend d'aucune application**. N'importe quelle machine et n'importe quel agent peuvent y accéder simultanément et travailler de façon atomique. Et pour les graphiques à la Obsidian ? Il suffit de prompter ton agent pour générer tes propres graphes sur mesure à la demande, sans être limité par une interface figée.

## Guide étape par étape avec `Melvynx/kit-cerveau-ia`

Tu peux monter cette architecture en quelques minutes grâce aux skills open-source [Kit Cerveau IA](https://github.com/Melvynx/kit-cerveau-ia) créés par Melvyn (Codelynx).

### Étape 1 : Créer ton Brain (`setup-brain`)

Crée un dossier dédié sur ton PC (par exemple `BrainIA` ou `cc-workspace`), ouvre-le dans ton agent de code (Claude Code, etc.) et envoie ce prompt :

```text
Crée mon brain dans ce dossier avec ce skill : https://github.com/Melvynx/kit-cerveau-ia/tree/main/skills/setup-brain
```

Le skill `setup-brain` te pose 10 questions ciblées (qui tu es, ton niveau technique, comment les agents doivent travailler avec toi, tes projets en cours), puis génère :

- **`AGENTS.md`** : le guide unique qui indique à tous tes agents qui tu es, où tout se trouve et tes règles de travail.
- **Un dossier par projet** avec son `About.md` (état actuel, liens clés, décisions prises et *pourquoi*) et sa `Roadmap.md`.
- **Le kit de skills** installé pour tous tes dossiers et dans ton brain (`/done`, `/connect-tool`, `skill-manager` et `/grill-me` de Matt Pocock).

*(Si tu veux installer uniquement les skills sans créer de dossier brain : `npx skills add Melvynx/kit-cerveau-ia -g -a claude-code -s '*' -y`.)*

### Étape 2 : Brancher tes outils (`/connect-tool`)

Dans ton brain, lance `/connect-tool` suivi du service à connecter (par exemple `/connect-tool notion` ou `/connect-tool stripe`).

L'agent installe la CLI officielle (ou écrit un petit wrapper Python sur l'API), vérifie que la connexion fonctionne et crée un skill réutilisable partout. **Règle de sécurité** : tes clés API restent strictement en local sur ta machine, jamais dans un fichier poussé sur GitHub.

### Étape 3 : Lui apprendre tes méthodes (`skill-manager` & `/grill-me`)

Réalise une tâche récurrente une première fois avec ton agent (revue hebdo, publication d'article, newsletter), puis demande à `skill-manager` : *« fais-en un skill »*. La fois suivante, une seule commande suffit.

Avant un gros projet ou une architecture floue, lance `/grill-me` : l'agent te questionne sans pitié pour affûter le plan avant d'agir.

### Étape 4 : Sauvegarder à chaque session (`/done`)

À la fin d'une session dans ton brain, lance `/done`. L'agent range ce qui a changé dans le bon `About.md` (état, décisions et options écartées), met à jour la `Roadmap.md`, ajoute une ligne dans ton journal du jour et sauvegarde le tout.

## Ce que ça donne au quotidien

Dans mon propre dossier `BrainIA`, cette simple arborescence de fichiers texte pilote mes cours à l'IIT (IA & robotique), mon SaaS en auto-entrepreneur, mon blog technique et mes publications LinkedIn/X — avec plusieurs agents qui lisent exactement le même `AGENTS.md`.

Arrête d'adapter ton travail à l'interface d'une application de notes. Construis un cerveau en fichiers texte qui t'appartient, synchronise-le sur Git et fais tourner tes agents comme un stand de Formule 1.
