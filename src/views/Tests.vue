
## 4. `Tests.vue` (Tests)

```markdown
---
title: Tests et Qualité de Code
sidebar_position: 4
---

# Tests et Outils de Qualité de Code

## Tests de construction

Le test principal vérifie que Docusaurus peut construire le site sans erreurs :

```json
// package.json
{
  "scripts": {
    "test": "npm run build",
    "build": "docusaurus build",
    "serve": "docusaurus serve"
  }
}