
## 3. `Deploy.vue` (Déploiement)

```markdown
---
title: Déploiement sur GitHub Pages
sidebar_position: 3
---

# Déploiement Automatique sur GitHub Pages

## Configuration de GitHub Pages

1. Allez dans les paramètres de votre dépôt GitHub
2. Dans la sidebar gauche, cliquez sur "Pages"
3. Dans "Source", sélectionnez "GitHub Actions"
4. Le workflow se déclenchera automatiquement après chaque push sur main

## Configuration de Docusaurus pour GitHub Pages

Assurez-vous que votre `docusaurus.config.js` est correctement configuré :

```javascript
module.exports = {
  title: 'Docusaurus CI/CD Exam',
  tagline: 'Documentation du projet d\'examen',
  url: 'https://votre-username.github.io',
  baseUrl: '/docusaurus-ci-exam/',
  organizationName: 'votre-username',
  projectName: 'docusaurus-ci-exam',
  trailingSlash: false,
  // ... autres configurations
};