import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <div className="relative h-24 flex items-center">
      <Image
        src="/images/Recette27.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover brightness-50"
      />
      {/* Logo cliquable -> retour accueil */}
      <Link href="/" className="relative z-10 px-8">
        <p className="text-white font-bold text-lg tracking-wide">
          LES PETITS PLATS ©
        </p>
      </Link>
    </div>
  );
}