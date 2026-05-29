# Les Petits Plats 🍳

Site de recettes développé en **REACT** dans le cadre du **Projet 5** de la formation Développeur IA d'OpenClassrooms.

L'application permet de parcourir 50 recettes via une barre de recherche principale et trois filtres dynamiques (ingrédients, appareils, ustensiles).

## 🚀 Installation

```bash
git clone https://github.com/Wdj39/WD.petit.plat.git
cd WD.petit.plat
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## ✨ Fonctionnalités

- 🔍 Recherche principale (titre, description, ingrédients) à partir de 3 caractères
- 🏷️ Filtres dynamiques en intersection (ingrédients, appareils, ustensiles)
- ⚡ Recherche insensible aux accents et à la casse + debounce 300ms
- 📄 Pages recettes dynamiques (`/recette/[slug]`) et gestion du 404
- 🖼️ Images optimisées en WebP (gain ~80% vs JPEG)

## 🛠 Technologies

- **Next.js 16** (App Router, Turbopack)
- **React 19** (Hooks : `useState`, `useMemo`, `useEffect`)
- **Tailwind CSS** pour le style
- **Sharp** pour l'optimisation des images

## 📖 Auteur

Projet réalisé par **Wdj39** - Formation Développeur IA, OpenClassrooms (2026).
