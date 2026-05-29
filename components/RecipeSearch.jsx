"use client";

import { useState, useMemo, useEffect } from "react";
import Header from "./Header";
import RecipeCard from "./RecipeCard";
import FilterDropdown from "./FilterDropdown";
import {
  getIngredients,
  getAppliances,
  getUstensils,
  matchesSearch,
} from "@/utils/filters";

export default function RecipeSearch({ recipes }) {
  // Recherche principale : saisie immédiate + valeur "debouncée" pour le filtrage
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  // Debounce : on attend 300ms après la dernière frappe avant de filtrer
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [selectedUstensils, setSelectedUstensils] = useState([]);

  // Filtrage : barre principale (≥ 3 caractères) + tags (intersection)
  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      // 1. Recherche principale (ignorée tant qu'on n'a pas 3 caractères)
      if (search.trim().length >= 3 && !matchesSearch(recipe, search)) {
        return false;
      }

      // 2. Tags : tous les tags sélectionnés doivent être présents
      const matchIngredients = selectedIngredients.every((tag) =>
        recipe.ingredients.some(
          (ing) => ing.ingredient.toLowerCase().trim() === tag
        )
      );
      const matchAppliances = selectedAppliances.every(
        (tag) => recipe.appliance.toLowerCase().trim() === tag
      );
      const matchUstensils = selectedUstensils.every((tag) =>
        recipe.ustensils.some((u) => u.toLowerCase().trim() === tag)
      );

      return matchIngredients && matchAppliances && matchUstensils;
    });
  }, [recipes, search, selectedIngredients, selectedAppliances, selectedUstensils]);

  // Les listes de tags se basent sur les recettes filtrées (mise à jour dynamique)
  const ingredientOptions = getIngredients(filteredRecipes);
  const applianceOptions = getAppliances(filteredRecipes);
  const ustensilOptions = getUstensils(filteredRecipes);

  // Fonctions pour ajouter/retirer un tag
  const addTag = (setter, list, tag) => {
    if (!list.includes(tag)) setter([...list, tag]);
  };
  const removeTag = (setter, list, tag) => {
    setter(list.filter((t) => t !== tag));
  };

  // Tous les tags sélectionnés réunis pour l'affichage
  const allTags = [
    ...selectedIngredients.map((t) => ({ type: "ing", value: t })),
    ...selectedAppliances.map((t) => ({ type: "app", value: t })),
    ...selectedUstensils.map((t) => ({ type: "ust", value: t })),
  ];

  const handleRemoveTag = (tag) => {
    if (tag.type === "ing") removeTag(setSelectedIngredients, selectedIngredients, tag.value);
    if (tag.type === "app") removeTag(setSelectedAppliances, selectedAppliances, tag.value);
    if (tag.type === "ust") removeTag(setSelectedUstensils, selectedUstensils, tag.value);
  };

  return (
    <>
      {/* La barre du hero est contrôlée par ce composant */}
      <Header search={searchInput} onSearchChange={setSearchInput} />

      <section className="max-w-7xl mx-auto px-6 py-10">
        {/* Filtres + compteur */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4">
            <FilterDropdown
              label="Ingrédients"
              items={ingredientOptions}
              selected={selectedIngredients}
              onSelect={(tag) => addTag(setSelectedIngredients, selectedIngredients, tag)}
            />
            <FilterDropdown
              label="Appareils"
              items={applianceOptions}
              selected={selectedAppliances}
              onSelect={(tag) => addTag(setSelectedAppliances, selectedAppliances, tag)}
            />
            <FilterDropdown
              label="Ustensiles"
              items={ustensilOptions}
              selected={selectedUstensils}
              onSelect={(tag) => addTag(setSelectedUstensils, selectedUstensils, tag)}
            />
          </div>
          <p className="font-bold">{filteredRecipes.length} recettes</p>
        </div>

        {/* Tags sélectionnés */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-8">
            {allTags.map((tag, i) => (
              <span
                key={i}
                className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-lg text-sm capitalize"
              >
                {tag.value}
                <button onClick={() => handleRemoveTag(tag)} className="font-bold">
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Grille de recettes ou message "aucun résultat" */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 py-16 text-lg">
            {search.trim().length >= 3
              ? `Aucune recette ne contient « ${search} ». Vous pouvez chercher « tarte aux pommes », « poisson », etc.`
              : "Aucune recette ne correspond à votre sélection."}
          </p>
        )}
      </section>
    </>
  );
}