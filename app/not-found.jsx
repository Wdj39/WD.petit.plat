import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-[calc(100vh-72px)] flex flex-col items-center justify-center">
      {/* Image de fond */}
      <Image
        src="/images/Recette02.webp"
        alt="Page introuvable"
        fill
        sizes="100vw"
        className="object-cover brightness-50"
      />

      {/* Logo */}
      <div className="absolute top-6 left-8 z-10">
        <p className="text-white font-bold text-lg">LES PETITS PLATS ©</p>
      </div>

      {/* Contenu */}
      <div className="relative z-10 text-center">
        <h1 className="text-yellow-400 text-8xl font-bold mb-4">404 :(</h1>
        <p className="text-white text-2xl">
          La page que vous demandez est introuvable.
        </p>
        <Link href="/" className="mt-8 inline-block text-white underline text-lg">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}