# Ethias Solutions

Maquette fonctionnelle du dispositif **Ethias Solutions** : catalogue de solutions de prévention, fiches détaillées, cas clients, configurateur de devis et panier.

Réalisé par [Moovizz](https://www.moovizz.be).

## Stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- React Router, TanStack Query, react-hook-form + zod

## Développement

```sh
npm install
npm run dev        # serveur de dev sur http://localhost:8080
npm run build      # build de production (dist/)
npm run test       # tests unitaires (vitest)
```

## Intégration AEM

Le site expose des routes `/embed/*` (sans header/footer, fond transparent) ainsi qu'un Web Component `<ethias-embed>` pour l'intégration dans Adobe Experience Manager.

Voir [docs/aem-integration.md](docs/aem-integration.md) pour le guide complet (iframe, Web Component, composant AEM natif, payload de devis, CSP).
