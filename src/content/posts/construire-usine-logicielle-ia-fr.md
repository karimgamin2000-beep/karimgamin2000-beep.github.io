---
title: "Comment construire une usine logicielle IA simple et fiable : du vibe coding au développement agentique (tutoriel complet)"
description: "Guide pratique de A à Z pour bâtir votre propre usine logicielle basée sur AGENTS.md, des sous-agents spécialisés, des skills, des hooks déterministes et un workflow de PR rigoureux — avec une application TypeScript complète."
pubDate: 2026-12-31
lang: "fr"
category: "ai"
categories: ["ai", "tools", "developpement"]
tags: ["software-factory", "agents-ia", "agents-md", "typescript", "fastify", "vitest", "architecture"]
draft: false
featured: true
popular: false
translationSlug: "build-ai-software-factory-en"
---

Demander à un assistant IA d'écrire une fonctionnalité dans une fenêtre de chat fonctionne très bien pour un prototype de week-end. Sur une application réelle, avec des règles métier, une suite de tests et des délais de livraison, cette approche s'effondre vite. L'agent oublie vos conventions au dixième prompt, duplique des utilitaires qui existent déjà et déclare la tâche terminée alors que le typage ne passe plus.

La solution ne consiste pas à écrire de meilleurs prompts. Elle consiste à changer de système : passer du *vibe coding* improvisé à une **usine logicielle agentique**.

Dans ce tutoriel complet, nous allons construire une usine logicielle simple, reproductible et alignée sur les meilleurs standards d'ingénierie logicielle. Nous nous appuyons sur un **standard agnostique (`AGENTS.md`)** qui fonctionne aussi bien avec **Google Antigravity**, **Claude Code** que **Codex**. Et plutôt que de rester dans la théorie, nous allons dérouler l'ensemble du processus sur une vraie application TypeScript de A à Z : **`taskflow-api`**, une API REST de gestion de tâches avec échéances, validation stricte et interface web légère.

---

## Partie 1 : Les fondations avant l'usine

Avant de créer un seul agent ou d'automatiser une seule étape, il faut comprendre pourquoi la plupart des flux de travail assistés par IA échouent en production — et quelles couches doivent exister sous le capot.

### 1. Comment le développement assisté par IA a évolué

Le développement assisté par IA a suivi quatre générations distinctes :

1. **L'autocomplétion de lignes** : le modèle devine les dix prochains caractères dans votre éditeur. Vous gardez 100 % du contexte, de l'architecture et des décisions.
2. **Le chat dans le navigateur ou l'IDE** : vous copiez-collez du code entre deux fenêtres. Le modèle produit des fonctions isolées, mais ne voit pas votre dépôt complet.
3. **Le *vibe coding* en mode agentique** : vous ouvrez un terminal ou un harnais IA capable de lire et d'éditer des fichiers, et vous lui demandez d'implémenter une fonctionnalité entière en une phrase. Ça va très vite… jusqu'au moment où le contexte déborde.
4. **L'usine logicielle (développement agentique structuré)** : vous cessez de micro-gérer l'agent dans une conversation fleuve. Vous construisez un **environnement déterministe** autour de lui : mémoire projet persistante, briefs techniques courts, sous-agents aux permissions limitées, hooks automatiques et portes de validation humaines.

Le changement de rôle est net. Vous n'êtes plus le développeur qui tape chaque accolade ni le relecteur qui répète les mêmes consignes à chaque session. Vous devenez **l'architecte de la chaîne de production**.

### 2. Pourquoi le *vibe coding* finit par casser

Le *vibe coding* échoue pour quatre raisons mécaniques, indépendantes du modèle choisi :

- **La pollution de contexte** : après trente échanges, la fenêtre de contexte contient des tentatives ratées, des fichiers obsolètes et des corrections contradictoires. La précision du modèle chute.
- **L'absence de contrat explicite** : si vos conventions d'architecture, vos commandes de test et vos interdits ne sont écrits nulle part dans le dépôt, l'agent improvise.
- **L'auto-déclaration de réussite** : sans porte de vérification déterministe (lint, typage, tests), un LLM est naturellement confiant. Il vous annonce « C'est prêt ! » sur du code qui ne compile pas.
- **Le mélange des responsabilités** : demander à la même session d'explorer le dépôt, d'écrire la spec, de coder le backend, de bâtir le front, d'écrire les tests et de vérifier sa propre copie garantit des angles morts.

Une usine logicielle élimine ces quatre défauts un par un.

### 3. Les cinq couches d'un workflow assisté par IA

Une usine logicielle fiable n'est pas une boîte noire magique. Elle repose sur **cinq couches simples**, empilées dans l'ordre exact où le travail avance :

```text
[ 5. Livraison    ] -> PR structurée, diff propre, revue humaine ciblée
[ 4. Workflow     ] -> Orchestrateur qui enchaîne les étapes et les validations
[ 3. Agents       ] -> 7 sous-agents spécialisés à périmètre et outils bornés
[ 2. Connaissance ] -> AGENTS.md, Skills réutilisables, Hooks déterministes
[ 1. Contexte     ] -> Exploration ciblée et brief technique d'une page
```

Chaque couche résout un problème précis :

- **Couche Contexte** : contrôler ce que l'agent lit avant d'écrire la moindre ligne.
- **Couche Connaissance** : écrire les règles du projet une seule fois dans le dépôt.
- **Couche Agents** : découper le travail entre des rôles spécialisés au lieu d'une session surchargée.
- **Couche Workflow** : orchestrer l'ordre d'exécution avec des arrêts humains (*human-in-the-loop*) aux bons endroits.
- **Couche Livraison** : transformer la sortie des agents en Pull Request lisible, testée et prête à être fusionnée.

### 4. La couche Contexte : explorer avant de construire

L'erreur numéro un consiste à ouvrir une session d'agent et à demander directement : « Ajoute le filtre par échéance et le changement de statut sur les tâches ».

Dans une usine logicielle, on sépare strictement **l'exploration** de **l'exécution**.

1. **Session d'exploration (lecture seule)** : vous demandez à l'agent d'inspecter le dépôt, d'identifier 2 ou 3 fonctionnalités similaires, de noter les conventions de nommage, la gestion d'erreurs et la structure des tests. Aucun fichier n'est modifié.
2. **Brief technique d'une page** : vous figez ce que vous avez appris dans un document court — objectif, fichiers concernés, règles métier, cas limites et critères d'acceptation vérifiables.
3. **Nouvelle session propre** : vous démarrez une session vierge avec uniquement ce brief et le fichier `AGENTS.md`. Zéro historique pollué.

Ce simple réflexe réduit immédiatement les régressions et la consommation de tokens.

### 5. La couche Connaissance : `AGENTS.md`, Skills et Hooks

Pour ne pas dépendre d'un seul éditeur ou d'un seul fournisseur, nous utilisons le standard **`AGENTS.md`** à la racine du dépôt. Tous les harnais modernes lisent ou savent s'y référer :

| Concept | Standard agnostique | Google Antigravity | Claude Code | Codex |
|---|---|---|---|---|
| Mémoire projet | `AGENTS.md` | `AGENTS.md` | `CLAUDE.md` (ou lien vers `AGENTS.md`) | `AGENTS.md` |
| Procédures réutilisables | `.agents/skills/<nom>/SKILL.md` | `.agents/skills/` | `.claude/skills/` | Skills / prompts repo |
| Sous-agents spécialisés | `.agents/agents/<nom>.md` | Sous-agents / workflows | `.claude/agents/` | Rôles dédiés |
| Hooks déterministes | Scripts `npm` + hooks harnais | Hooks / gates CI | `.claude/settings.json` | Commandes pre-commit / CI |

> **Astuce pratique** : gardez une seule source de vérité (`AGENTS.md` et `.agents/`). Si un outil de votre équipe attend `CLAUDE.md`, créez un fichier minimal qui pointe simplement vers `AGENTS.md` ou un lien symbolique. Ne dupliquez jamais vos règles.

La couche Connaissance s'appuie sur trois briques :

1. **`AGENTS.md` (le contrat)** : court, factuel, orienté commandes. Stack exacte, structure des dossiers, commandes de vérification, conventions et interdits stricts.
2. **Skills (les savoir-faire répétables)** : une procédure testée que vous voulez déclencher à l'identique (par exemple `build-with-tests`). Elle contient un en-tête YAML (`name`, `description`) pour que l'agent sache quand l'activer.
3. **Hooks (les garde-fous déterministes)** : un prompt peut être oublié par le modèle. Un script exécuté automatiquement avec un code de sortie `0` (succès) ou `1` (échec) ne négocie jamais. C'est lui qui lance le linter, le compilateur TypeScript et les tests.

---

## Partie 2 : Construire l'usine d'agents

Maintenant que les fondations sont posées, nous allons assembler la chaîne complète : sept rôles spécialisés, un orchestrateur, une boucle de livraison propre, puis le cas concret **`taskflow-api`** de A à Z.

### 6. La couche Agents : sept agents spécialisés pour des tâches ciblées

Une seule session IA à qui l'on donne tous les droits (lecture, écriture, shell, tests) finit par couper les coins ronds. L'approche fiable consiste à découper le cycle en **sept sous-agents spécialisés**, chacun doté d'un périmètre et d'outils strictement limités :

| # | Agent | Permissions | Rôle exact | Sortie attendue |
|---|---|---|---|---|
| 1 | `codebase-researcher` | Lecture seule | Analyse l'architecture, trouve les patterns existants et les dépendances. | Rapport concis des fichiers et conventions. |
| 2 | `story-writer` | Lecture + écriture specs | Transforme un besoin flou en user story claire avec critères d'acceptation. | Ticket structuré en critères testables. |
| 3 | `spec-writer` | Lecture + écriture specs | Rédige le brief technique d'une page (contrat API, schémas Zod, cas limites). | Fichier `specs/<feature>.md`. |
| 4 | `backend-builder` | Lecture + écriture `src/api/` | Implémente routes, services et schémas de validation côté serveur. | Code backend minimal et typé. |
| 5 | `frontend-builder` | Lecture + écriture `public/` | Implémente l'interface légère et la consommation de l'API. | UI fonctionnelle sans surcharge. |
| 6 | `test-verifier` | Lecture + écriture `tests/` + test | Écrit et exécute les tests unitaires et d'intégration pour chaque critère. | Suite Vitest verte. |
| 7 | `implementation-validator` | Lecture + commandes de check | Lance typecheck, lint, tests et vérifie la conformité au brief. | Verdict `PASS` ou liste de blocages. |

Le principe clé est simple : **`backend-builder` ne touche pas aux tests qui valident son propre travail**, et **`implementation-validator` n'a pas le droit de modifier le code pour masquer un échec**. Il rapporte les erreurs factuellement.

### 7. La couche Workflow : l'orchestrateur qui pilote la chaîne

Les sept agents ne tournent pas dans le désordre. Un orchestrateur exécute une séquence claire, avec **deux arrêts humains obligatoires** :

```text
Demande brute
   │
   ▼
1. codebase-researcher  (lecture seule)
   │
   ▼
2. story-writer + spec-writer
   │
   ▼
[ ARRÊT HUMAIN #1 ] ──► Vous validez le brief technique d'1 page
   │
   ▼
3. backend-builder  ──► (en parallèle si contrat figé) ──► 4. frontend-builder
   │
   ▼
5. test-verifier (Vitest)
   │
   ▼
6. implementation-validator (typecheck + lint + test + build)
   │
   ├── Échec -> retour ciblé à l'agent responsable (max 2 boucles)
   └── Succès
         │
         ▼
[ ARRÊT HUMAIN #2 ] ──► Vous relisez le diff et validez la PR
```

> **Règle d'or de rentabilité** : ne visez pas le « 100 % autonome sans humain » dès le premier jour. Les deux arrêts humains prennent deux minutes et éliminent 90 % des dérives d'architecture avant qu'une seule mauvaise ligne ne parte en revue.

Notez également la limite de boucles (`max 2 boucles`). Si un agent échoue deux fois à corriger un test ou une erreur de typage, l'usine s'arrête et escalade. Un agent qui boucle indéfiniment brûle vos tokens sans comprendre la cause racine.

### 8. La couche Livraison : PRs, revues et nouveau cycle SDLC

Dans un flux classique, la revue de code consistait à relire chaque ligne à la recherche de fautes de frappe ou d'oublis de typage. Avec des agents, les outils déterministes (ESLint, `tsc --noEmit`, Vitest) s'occupent déjà de la mécanique.

Votre revue humaine change de nature. Elle se concentre sur trois questions :

1. **La solution répond-elle au brief validé** (sans sur-ingénierie ni fichiers modifiés hors périmètre) ?
2. **Les cas limites et règles de sécurité sont-ils réellement couverts** par les tests ?
3. **Les décisions d'architecture restent-elles simples à maintenir** dans six mois ?

Pour rendre cette revue rapide, chaque Pull Request générée par l'usine doit suivre un format standardisé : lien vers le brief, résumé du changement en trois lignes, preuve d'exécution de la commande `npm run verify`, et liste des risques ou points à regarder en priorité.

### 9. Construire votre première usine logicielle de A à Z

Passons à la pratique. Nous allons construire et faire évoluer **`taskflow-api`**, une application réelle de gestion de tâches en TypeScript avec :

- **Backend** : Node.js + Fastify + Zod (validation stricte des entrées)
- **Frontend** : interface web légère HTML/TS consommée directement par Fastify
- **Qualité** : TypeScript strict (`tsc --noEmit`), ESLint, Vitest

#### Étape 1 : Structure du dépôt

```text
taskflow-api/
├── AGENTS.md
├── package.json
├── tsconfig.json
├── eslint.config.js
├── specs/
│   └── 001-task-due-date-filter.md
├── scripts/
│   └── verify.mjs
├── .agents/
│   ├── skills/
│   │   └── build-with-tests/
│   │       └── SKILL.md
│   └── agents/
│       ├── codebase-researcher.md
│       ├── story-writer.md
│       ├── spec-writer.md
│       ├── backend-builder.md
│       ├── frontend-builder.md
│       ├── test-verifier.md
│       └── implementation-validator.md
├── src/
│   ├── server.ts
│   ├── schemas/
│   │   └── task.schema.ts
│   ├── services/
│   │   └── task.service.ts
│   └── routes/
│       └── tasks.route.ts
├── public/
│   └── index.html
└── tests/
    └── tasks.route.test.ts
```

#### Étape 2 : Initialiser le contrat `AGENTS.md`

Créez `AGENTS.md` à la racine. Restez court et concret (moins de 60 lignes) :

```markdown
# AGENTS.md — taskflow-api

## Stack
- Runtime : Node.js 22+ / TypeScript strict
- API : Fastify 5 + Zod 3
- Tests : Vitest + Supertest (ou `app.inject()` natif Fastify)
- Lint : ESLint 9 (flat config)

## Commandes de référence
- Installer : `npm install`
- Démarrer : `npm run dev`
- Typage : `npm run typecheck`
- Lint : `npm run lint`
- Tests : `npm test`
- Vérification complète : `npm run verify`

## Architecture & Conventions
- Validation d'entrée obligatoire avec Zod dans `src/schemas/`.
- Logique métier pure et testable dans `src/services/` (aucun import Fastify dans les services).
- Routes fines dans `src/routes/` : valider, appeler le service, renvoyer le code HTTP.
- Ne jamais utiliser `any`, `as any`, ni ignorer une règle ESLint sans justification explicite.
- Toute nouvelle fonctionnalité commence par un brief validé dans `specs/`.

## Définition de « Terminé »
- `npm run verify` retourne le code de sortie `0`.
- Chaque critère d'acceptation du brief est couvert par au moins un test dans `tests/`.
- Aucun fichier hors périmètre n'est modifié.
```

#### Étape 3 : Le `package.json` et le hook déterministe

Voici les scripts essentiels dans `package.json` :

```json
{
  "name": "taskflow-api",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src tests",
    "test": "vitest run",
    "verify": "npm run typecheck && npm run lint && npm test && npm run build"
  }
}
```

Et un hook déterministe léger (`scripts/verify.mjs`) que vous pouvez brancher sur un hook post-édition ou en pre-PR :

```js
import { execFileSync } from 'node:child_process';

const checks = [
  ['typecheck', 'npm', ['run', 'typecheck']],
  ['lint', 'npm', ['run', 'lint']],
  ['test', 'npm', ['test']],
  ['build', 'npm', ['run', 'build']],
];

for (const [name, cmd, args] of checks) {
  console.log(`\n[verify] Exécution : ${name}...`);
  try {
    execFileSync(cmd, args, { stdio: 'inherit', shell: false });
  } catch {
    console.error(`\n[verify] ÉCHEC sur ${name}. Corrigez avant de continuer.`);
    process.exit(1);
  }
}

console.log('\n[verify] OK — toutes les portes sont vertes.');
```

Remarquez l'usage de `execFileSync` avec `shell: false` et un tableau d'arguments explicite : aucune interpolation shell libre, même dans un script d'automatisation.

#### Étape 4 : Créer le Skill `build-with-tests`

Créez `.agents/skills/build-with-tests/SKILL.md` :

```markdown
---
name: build-with-tests
description: Implémente une fonctionnalité à partir d'un brief dans specs/ avec schémas Zod, logique métier pure, tests Vitest et validation npm run verify.
---

# Procédure build-with-tests

1. Lire `AGENTS.md` et le brief `specs/<feature>.md`.
2. Inspecter 2 fichiers existants similaires dans `src/` et `tests/`.
3. Mettre à jour d'abord le schéma Zod (`src/schemas/`).
4. Implémenter la logique métier pure (`src/services/`) puis la route (`src/routes/`).
5. Ajouter les tests unitaires et d'intégration (`tests/`) couvrant chaque critère d'acceptation et chaque cas limite.
6. Exécuter `npm run verify`. En cas d'échec, corriger la cause racine et relancer (maximum 2 tentatives).
```

#### Étape 5 : Définir les 7 sous-agents (extrait concret)

Chaque fichier dans `.agents/agents/` définit un rôle strict. Voici trois exemples représentatifs :

```markdown
<!-- .agents/agents/codebase-researcher.md -->
---
name: codebase-researcher
tools: [read, search, list]
---
Tu es un chercheur de codebase en lecture seule.
Ne modifie jamais de fichier.
Pour chaque tâche, retourne :
1. Les fichiers existants directement concernés.
2. Les conventions observées (nommage, validation, codes HTTP, structure des tests).
3. Les risques d'impact ou dépendances cachées.
```

```markdown
<!-- .agents/agents/backend-builder.md -->
---
name: backend-builder
tools: [read, write, edit]
---
Tu implémentes uniquement le code serveur dans `src/`.
Respecte strictement `AGENTS.md` et le brief validé dans `specs/`.
Ne modifie pas `tests/` ni `public/`.
```

```markdown
<!-- .agents/agents/implementation-validator.md -->
---
name: implementation-validator
tools: [read, run_verify]
---
Tu exécutes `node scripts/verify.mjs` et tu compares le diff Git au brief `specs/`.
Tu ne corriges rien toi-même.
Retourne un verdict structuré : `PASS` ou `FAIL` avec la liste exacte des écarts.
```

Les quatre autres agents (`story-writer`, `spec-writer`, `frontend-builder`, `test-verifier`) suivent exactement le même format court et strict.

#### Étape 6 : Le socle minimal de `taskflow-api`

Voici le schéma Zod, le service et la route de départ :

```ts
// src/schemas/task.schema.ts
import { z } from 'zod';

export const TaskStatusSchema = z.enum(['todo', 'in_progress', 'done']);

export const CreateTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format attendu : YYYY-MM-DD').optional(),
});

export const ListTasksQuerySchema = z.object({
  status: TaskStatusSchema.optional(),
  dueBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format attendu : YYYY-MM-DD').optional(),
});

export type TaskStatus = z.infer<typeof TaskStatusSchema>;
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type ListTasksQuery = z.infer<typeof ListTasksQuerySchema>;

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate?: string;
  createdAt: string;
}
```

```ts
// src/services/task.service.ts
import { randomUUID } from 'node:crypto';
import type { CreateTaskInput, ListTasksQuery, Task, TaskStatus } from '../schemas/task.schema.js';

export class TaskService {
  private readonly tasks = new Map<string, Task>();

  create(input: CreateTaskInput): Task {
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      status: 'todo',
      ...(input.dueDate ? { dueDate: input.dueDate } : {}),
      createdAt: new Date().toISOString(),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  list(query: ListTasksQuery = {}): Task[] {
    return [...this.tasks.values()].filter((task) => {
      if (query.status && task.status !== query.status) return false;
      if (query.dueBefore) {
        if (!task.dueDate || task.dueDate > query.dueBefore) return false;
      }
      return true;
    });
  }

  updateStatus(id: string, status: TaskStatus): Task | null {
    const current = this.tasks.get(id);
    if (!current) return null;
    const updated: Task = { ...current, status };
    this.tasks.set(id, updated);
    return updated;
  }
}
```

```ts
// src/routes/tasks.route.ts
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import {
  CreateTaskSchema,
  ListTasksQuerySchema,
  TaskStatusSchema,
} from '../schemas/task.schema.js';
import type { TaskService } from '../services/task.service.js';

const PatchTaskStatusSchema = z.object({ status: TaskStatusSchema });

export function registerTaskRoutes(app: FastifyInstance, service: TaskService): void {
  app.post('/api/tasks', async (request, reply) => {
    const parsed = CreateTaskSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid payload', details: parsed.error.flatten() });
    }
    const task = service.create(parsed.data);
    return reply.code(201).send(task);
  });

  app.get('/api/tasks', async (request, reply) => {
    const parsed = ListTasksQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid query', details: parsed.error.flatten() });
    }
    return reply.send({ items: service.list(parsed.data) });
  });

  app.patch<{ Params: { id: string } }>('/api/tasks/:id/status', async (request, reply) => {
    const parsed = PatchTaskStatusSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid status', details: parsed.error.flatten() });
    }
    const updated = service.updateStatus(request.params.id, parsed.data.status);
    if (!updated) {
      return reply.code(404).send({ error: 'Task not found' });
    }
    return reply.send(updated);
  });
}
```

#### Étape 7 : Lancer une vraie fonctionnalité à travers l'usine

Supposons que nous voulions ajouter un **filtre `overdue=true`** (lister les tâches non terminées dont la `dueDate` est strictement antérieure à aujourd'hui) et l'afficher dans l'interface `public/index.html`.

1. **Brief produit par `spec-writer` (`specs/001-task-due-date-filter.md`)** :

```markdown
# Spec 001 — Filtre des tâches en retard (`overdue`)

## Objectif
Permettre de filtrer `GET /api/tasks?overdue=true` pour ne retourner que les tâches dont :
- `status !== 'done'`
- `dueDate` est définie et strictement `< today` (format `YYYY-MM-DD`, UTC).

## Règles & cas limites
- `overdue=false` ou omis : aucun filtrage sur le retard.
- Toute valeur invalide pour `overdue` (ex. `overdue=maybe`) renvoie `400`.
- Une tâche sans `dueDate` n'est jamais considérée en retard.
- Une tâche `done` avec une `dueDate` passée n'est pas considérée en retard.

## Fichiers autorisés
- `src/schemas/task.schema.ts`
- `src/services/task.service.ts`
- `public/index.html`
- `tests/tasks.route.test.ts`

## Critères d'acceptation
1. `GET /api/tasks?overdue=true` renvoie uniquement les tâches en retard non terminées.
2. `GET /api/tasks?overdue=maybe` renvoie HTTP `400`.
3. La case à cocher « En retard uniquement » dans `public/index.html` déclenche la requête filtrée.
```

**[ARRÊT HUMAIN #1]** : vous lisez cette spec en 30 secondes. Elle est claire, bornée et testable. Vous donnez le feu vert.

2. **Diff produit par `backend-builder`** :

```diff
--- a/src/schemas/task.schema.ts
+++ b/src/schemas/task.schema.ts
 export const ListTasksQuerySchema = z.object({
   status: TaskStatusSchema.optional(),
   dueBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format attendu : YYYY-MM-DD').optional(),
+  overdue: z.enum(['true', 'false']).optional(),
 });
```

```diff
--- a/src/services/task.service.ts
+++ b/src/services/task.service.ts
-  list(query: ListTasksQuery = {}): Task[] {
+  list(query: ListTasksQuery = {}, today = new Date().toISOString().slice(0, 10)): Task[] {
     return [...this.tasks.values()].filter((task) => {
       if (query.status && task.status !== query.status) return false;
       if (query.dueBefore) {
         if (!task.dueDate || task.dueDate > query.dueBefore) return false;
       }
+      if (query.overdue === 'true') {
+        if (task.status === 'done' || !task.dueDate || task.dueDate >= today) return false;
+      }
       return true;
     });
   }
```

Remarquez l'injection propre du paramètre optionnel `today` : la méthode reste **pure et déterministe** pour les tests, sans bidouiller l'horloge système.

3. **Tests écrits par `test-verifier` (`tests/tasks.route.test.ts`)** :

```ts
import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { registerTaskRoutes } from '../src/routes/tasks.route.js';
import { TaskService } from '../src/services/task.service.js';

describe('GET /api/tasks?overdue=true', () => {
  it('returns only non-done tasks with a past dueDate', async () => {
    const app = Fastify();
    const service = new TaskService();
    registerTaskRoutes(app, service);

    const late = service.create({ title: 'Corriger CI', dueDate: '2026-01-01' });
    const doneLate = service.create({ title: 'Ancienne tâche', dueDate: '2026-01-01' });
    service.updateStatus(doneLate.id, 'done');
    service.create({ title: 'Sans échéance' });

    const res = await app.inject({ method: 'GET', url: '/api/tasks?overdue=true' });
    expect(res.statusCode).toBe(200);
    expect(res.json().items.map((t: { id: string }) => t.id)).toEqual([late.id]);
  });

  it('rejects invalid overdue query values with 400', async () => {
    const app = Fastify();
    registerTaskRoutes(app, new TaskService());

    const res = await app.inject({ method: 'GET', url: '/api/tasks?overdue=maybe' });
    expect(res.statusCode).toBe(400);
  });
});
```

4. **Validation déterministe par `implementation-validator`** :

```text
$ node scripts/verify.mjs

[verify] Exécution : typecheck...
[verify] Exécution : lint...
[verify] Exécution : test...
 ✓ tests/tasks.route.test.ts (2 tests)
[verify] Exécution : build...

[verify] OK — toutes les portes sont vertes.
```

5. **Structure de la Pull Request prête pour `[ARRÊT HUMAIN #2]`** :

```markdown
## Résumé
- Ajoute le filtre `overdue=true|false` sur `GET /api/tasks`.
- Injecte `today` dans `TaskService.list()` pour garder la logique pure et testable.
- Branche la case à cocher « En retard uniquement » dans `public/index.html`.

## Spec de référence
- `specs/001-task-due-date-filter.md`

## Preuves de vérification
- `node scripts/verify.mjs` -> exit code `0` (typecheck, lint, 2/2 tests Vitest, build).

## Périmètre & risques
- Fichiers modifiés : exactement les 4 fichiers autorisés dans la spec.
- Risque : fuseau horaire (comparaison UTC `YYYY-MM-DD`). Documenté dans la spec.
```

Vous relisez un diff de quelques lignes, vous vérifiez que les deux cas limites clés sont testés, et vous fusionnez. Pas de surprise.

---

## Partie 3 : Conclusion

Une bonne usine logicielle ne s'arrête pas à la première feature réussie — elle reste volontairement petite pour que vous compreniez chaque rouage.

### 10. Ce que je n'ai pas couvert (et où aller ensuite)

Pour garder cette première version simple et déployable en un après-midi, nous avons volontairement laissé de côté plusieurs briques avancées :

- **Exécution en parallèle dans des *worktrees* Git isolés** : indispensable quand plusieurs fonctionnalités tournent simultanément sans se marcher dessus.
- **CI complète et déploiement continu** : brancher exactement la même commande `npm run verify` dans GitHub Actions pour que le serveur rejoue les mêmes portes que les agents.
- **Observabilité et maîtrise des coûts** : suivre le nombre de tokens, le nombre de boucles d'échec par agent et le taux de PR acceptées du premier coup.
- **Sécurité avancée** : permissions de fichiers plus fines, scan de secrets automatique et garde-fous anti-injection de prompt lorsque les agents lisent des sources externes.
- **Base de données persistante et authentification** : dès que votre projet quitte le prototype, ajoutez des migrations versionnées et des tests de contrat DB dans la même porte `verify`.

Ajoutez ces briques **uniquement quand une vraie douleur apparaît**. Une usine trop lourde freine autant qu'un *vibe coding* sans garde-fous.

### 11. En guise de conclusion

Ce guide repose sur une idée simple : **utilisez l'IA pour automatiser ce qui est structuré, pas ce qui est chaotique.**

Avant toute automatisation, définissez le système. Écrivez `AGENTS.md`. Formalisez les compétences que vous répétez chaque semaine. Créez des agents dédiés à des tâches précises. Assemblez l'orchestrateur. Posez des garde-fous déterministes. Et gardez l'humain là où le jugement compte — pas là où il faut juste taper du code mécanique.

Une usine logicielle n'est pas une machine géante qui bâtit votre produit toute seule pendant la nuit. C'est un petit ensemble de fichiers versionnés dans votre dépôt qui transforment un développeur et une IA en équipe coordonnée. **Les agents sont la ressource. L'usine, c'est la manière dont vous les mettez en œuvre.**

#### La nouvelle façon de travailler

Dès qu'un seul ingénieur peut livrer une tranche verticale complète, la dynamique de toute l'équipe change.

Le développement logiciel a longtemps fonctionné comme une course de relais. Un produit rédige le besoin, un lead le traduit en spec, un backend conçoit l'API, un frontend construit l'interface et un spécialiste gère une intégration critique. Entre chaque passage de témoin, le travail attend.

```text
[ Ancienne configuration : chaîne de transferts ]

Produit ──► Lead (spec) ──► Backend ──► Frontend ──► Sécurité / QA
             (attente)     (attente)   (attente)      (attente)
```

L'usine supprime l'essentiel de ces attentes parce que l'expertise n'est plus enfermée dans l'agenda d'une seule personne. Elle devient partageable, sous forme de code et d'agents :

- Un développeur frontend qui n'a jamais configuré de webhook de paiement peut livrer la feature si le spécialiste paiements maintient l'agent `payments-integration`.
- Un développeur backend qui touche rarement au design system peut construire une interface propre grâce à l'agent `dashboard-component-builder`.
- Les agents `regression-suite-writer` (QA), `ci-pipeline-updater` (DevOps) et `auth-checker` (sécurité) deviennent accessibles à toute l'équipe à chaque PR.

```text
[ Nouvelle configuration : bibliothèque d'agents partagée ]

Ingénieur A ──┐
Ingénieur B ──┼──► Bibliothèque partagée d'agents (spec, backend, front, QA, sécu) ──► PR livrée
Ingénieur C ──┘         ▲
                        │ (amélioration continue)
                 Spécialistes (architecture, paiements, design, DevOps)
```

Les spécialistes ne disparaissent pas : ils changent d'effet de levier. Ce changement produit trois effets concrets :

1. **Un délai de livraison réduit** : une fonctionnalité qui bloquait trois agendas se livre par une seule personne. La PR s'ouvre le jour même au lieu d'une semaine plus tard.
2. **Des spécialistes à plus fort impact** : au lieu de passer la moitié de leur semaine à débloquer les mêmes intégrations au cas par cas, ils améliorent l'agent lui-même. Chaque correction profite immédiatement à toutes les livraisons suivantes.
3. **Un onboarding accéléré** : accueillir un nouveau développeur ne consiste plus à ajouter un nœud de coordination de plus. Il arrive dès le premier jour avec l'expertise collective de l'équipe encodée dans le dépôt.

Les équipes qui tirent vraiment parti de l'IA ne seront pas celles qui ont le plus gros effectif ou le plus gros budget tokens. Ce seront celles dont la bibliothèque d'agents reflète la rigueur collective : concise, bornée, mesurée et améliorée en continu.

Commencez petit : mettez en place `AGENTS.md` et `npm run verify` sur un dépôt actif dès cette semaine. Livrez une seule fonctionnalité en respectant les deux arrêts humains. Puis ajustez.

---

### Une brève note

Ce processus évoluera au gré des évolutions des outils, et chaque équipe a sa propre méthode de travail. La version que je vous présente ici est la plus simple qui ait fait ses preuves sous la pression des délais en production. Ce n'est pas une solution définitive, mais un point de départ que vous pouvez adapter à votre équipe, à vos outils et à vos préférences.

Si vous développez une version de ce projet au sein de votre équipe, je serais ravi de connaître vos retours d'expérience : ce qui a fonctionné et ce qui n'a pas fonctionné. Le meilleur moyen d'améliorer un processus est de tirer des enseignements des erreurs commises par d'autres. Bonne chance pour la construction de votre usine !

### Sources

- [How to Build a Software Factory with Claude Code — freeCodeCamp](https://www.freecodecamp.org/news/how-to-build-software-factory-with-claude-code/)
