import Image from "next/image";

export default function Header({ search, onSearchChange }) {
  return (
    <header className="relative h-[478px] flex flex-col items-center justify-center">
      <Image
        src="/images/Recette27.webp"
        alt="Les Petits Plats"
        fill
        sizes="100vw"
        className="object-cover brightness-50"
        priority
        loading="eager"
      />

      {/* Logo */}
      <div className="absolute top-6 left-8 z-10">
        <p className="text-white font-bold text-lg tracking-wide">
          LES PETITS PLATS ©
        </p>
      </div>

      {/* Contenu centré */}
      <div className="relative z-10 flex flex-col items-center gap-8 w-full px-8">
        <h1 className="text-yellow-400 font-bold text-5xl text-center uppercase leading-tight">
          Découvrez nos recettes<br />du quotidien, simples et délicieuses
        </h1>

        {/* Barre de recherche */}
        <div className="relative w-full max-w-3xl">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Recherchez une recette, un ingrédient..."
            className="w-full px-6 py-4 rounded-xl text-gray-800 text-lg outline-none shadow-lg bg-white"
          />
          <button
            type="button"
            aria-label="Rechercher"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black rounded-lg p-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}