// Extrait tous les ingrédients uniques des recettes données
export function getIngredients(recipes) {
  const set = new Set();
  recipes.forEach((recipe) => {
    recipe.ingredients.forEach((ing) => {
      set.add(ing.ingredient.toLowerCase().trim());
    });
  });
  return [...set].sort();
}

// Extrait tous les appareils uniques
export function getAppliances(recipes) {
  const set = new Set();
  recipes.forEach((recipe) => {
    if (recipe.appliance) {
      set.add(recipe.appliance.toLowerCase().trim());
    }
  });
  return [...set].sort();
}

// Extrait tous les ustensiles uniques
export function getUstensils(recipes) {
  const set = new Set();
  recipes.forEach((recipe) => {
    recipe.ustensils.forEach((u) => {
      set.add(u.toLowerCase().trim());
    });
  });
  return [...set].sort();
}

// Normalise une chaîne : minuscules + suppression des accents
export function normalize(str) {
  return str
    .toLowerCase()
    .normalize("NFD")                  // sépare les accents (é → e + ́)
    .replace(/[\u0300-\u036f]/g, "");  // supprime les marques d'accent
}

// La recette correspond-elle à la recherche principale ?
// On cherche dans le titre, la description et le nom des ingrédients.
export function matchesSearch(recipe, query) {
  const q = normalize(query);
  if (normalize(recipe.name).includes(q)) return true;
  if (normalize(recipe.description).includes(q)) return true;
  return recipe.ingredients.some((ing) => normalize(ing.ingredient).includes(q));
}