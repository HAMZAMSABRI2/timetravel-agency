# TimeTravel Agency — Webapp Interactive

Webapp pour une agence de voyage temporel fictive, créée dans le cadre d'un projet pédagogique M1/M2 Digital & IA.

## Stack Technique

- **Framework** : Next.js 16 (App Router) + TypeScript
- **Styles** : Tailwind CSS v4
- **Animations** : Framer Motion
- **Polices** : Playfair Display (titres) + Lato (corps)
- **IA Chatbot** : Mistral AI API (`mistral-small-latest`)
- **Déploiement** : Vercel (recommandé)

## Features

- Landing page immersive avec champ d'étoiles animé
- Présentation de l'agence avec statistiques
- Galerie de 3 destinations temporelles avec cards interactives expandables
- Quiz de personnalisation (4 questions) pour recommander une destination
- Chatbot IA conversationnel flottant (Mistral AI)
- Design responsive dark mode avec accents dorés
- Navigation sticky avec menu mobile

## Destinations

| Destination | Époque | Prix | Durée |
|---|---|---|---|
| 🗼 Paris | Belle Époque 1889 | 15 000€ | 7 jours |
| 🦕 Crétacé | -65 millions d'ans | 25 000€ | 5 jours |
| 🎨 Florence | Renaissance 1504 | 18 000€ | 6 jours |

## Installation

```bash
npm install
```

## Configuration

Copiez `.env.local.example` en `.env.local` et ajoutez votre clé Mistral AI :

```bash
cp .env.local.example .env.local
```

Obtenez une clé gratuite sur [console.mistral.ai](https://console.mistral.ai/).

Le chatbot fonctionne aussi sans clé API (réponse de fallback).

## Démarrage

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Déploiement Vercel

```bash
npx vercel --prod
```

Ajoutez la variable d'environnement `MISTRAL_API_KEY` dans les settings Vercel.

## IA Utilisées

- **Code** : Claude Sonnet 4.6 (via Claude Code)
- **Chatbot** : Mistral Small via API officielle
- **Animations** : Framer Motion (open source)

## Licence

Projet pédagogique — M1/M2 Digital & IA
