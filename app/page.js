import Header from "@/components/Header";
import RecipeSearch from "@/components/RecipeSearch";
import recipes from "@/data/recipes.json";

export default function Home() {
  return (
    <main>
      <RecipeSearch recipes={recipes} />
    </main>
  );
}