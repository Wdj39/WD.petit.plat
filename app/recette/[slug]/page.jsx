import Image from "next/image";
import recipes from "@/data/recipes.json";
import { notFound } from "next/navigation";
import Banner from "@/components/Banner";

export default async function RecettePage({ params }) {
  const { slug } = await params;
  const recipe = recipes.find((r) => r.slug === slug);

  if (!recipe) {
    notFound();
  }

  return (
    <>
      <Banner />
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-10">

          {/* Image */}
          <div className="relative w-full md:w-[400px] h-[400px] rounded-2xl overflow-hidden flex-shrink-0">
            <Image
              src={`/images/${recipe.image}`}
              alt={recipe.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>

          {/* Infos */}
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold">{recipe.name}</h1>

            <span className="bg-yellow-400 text-black font-bold px-4 py-1 rounded-full w-fit">
              {recipe.time} min
            </span>

            {/* Ingrédients */}
            <div>
              <h2 className="uppercase font-bold text-sm text-gray-500 mb-2">Ingrédients</h2>
              <ul className="grid grid-cols-2 gap-2">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-semibold">{ing.ingredient}</span>
                    {ing.quantity && (
                      <span className="text-gray-400"> {ing.quantity}{ing.unit ? ` ${ing.unit}` : ""}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Ustensiles */}
            <div>
              <h2 className="uppercase font-bold text-sm text-gray-500 mb-2">Ustensiles nécessaires</h2>
              <ul className="flex flex-wrap gap-2">
                {recipe.ustensils.map((u, i) => (
                  <li key={i} className="text-sm">{u}</li>
                ))}
              </ul>
            </div>

            {/* Appareil */}
            <div>
              <h2 className="uppercase font-bold text-sm text-gray-500 mb-2">Appareil nécessaire</h2>
              <p className="text-sm">{recipe.appliance}</p>
            </div>

            {/* Recette */}
            <div>
              <h2 className="uppercase font-bold text-sm text-gray-500 mb-2">Recette</h2>
              <p className="text-sm text-gray-700 leading-relaxed">{recipe.description}</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}