import Image from "next/image";
import Link from "next/link";

export default function RecipeCard({ recipe }) {
  return (
    <Link href={`/recette/${recipe.slug}`} className="block h-full">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer h-full flex flex-col">

        {/* Image */}
        <div className="relative aspect-[16/9]">
          <Image
            src={`/images/${recipe.image}`}
            alt={recipe.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
            className="object-cover"
          />
          {/* Badge temps */}
          <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
            {recipe.time}min
          </span>
        </div>

        {/* Contenu */}
        <div className="p-5 flex flex-col flex-1">
          <h2 className="font-bold text-lg mb-3">{recipe.name}</h2>

          <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-2">
            Recette
          </p>
          <p className="text-sm text-gray-600 mb-5 line-clamp-4">
            {recipe.description}
          </p>

          <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-3">
            Ingrédients
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
            {recipe.ingredients.slice(0, 6).map((ing, index) => (
              <li key={index} className="text-sm">
                <p className="text-gray-800">{ing.ingredient}</p>
                {ing.quantity && (
                  <p className="text-gray-400">
                    {ing.quantity}{ing.unit ? ` ${ing.unit}` : ""}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  );
}