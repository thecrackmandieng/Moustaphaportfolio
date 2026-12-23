# Portfolio de Moustapha Dieng

Site personnel d'un développeur mobile et full stack basé à Dakar : parcours, compétences, applications en ligne et projets IoT.

**En ligne :** https://thecrackmandieng.github.io/Moustaphaportfolio/

## Fonctionnalités

- Présentation audio en français et en wolof
- Galerie des applications en ligne et des projets
- Contenu séparé de l'affichage : les textes et les projets sont dans `src/app/portfolio.data.ts`

## Technique

- Angular 19 et TypeScript
- État géré avec les Signals (`signal`, `computed`), détection de changement `OnPush`
- Déploiement automatique sur GitHub Pages à chaque push sur `main`

## Lancer le projet

```bash
npm ci
npx ng serve
```

Le site est disponible sur http://localhost:4200.
