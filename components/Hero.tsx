import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[600px] w-full overflow-hidden">
      <Image
        src={SITE.hero.src}
        alt={SITE.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/70" />

      <header className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-6 text-sand-50">
        <Link href="#" className="font-display text-xl tracking-tight">
          {SITE.name}
        </Link>
        <nav className="hidden sm:flex items-center gap-8 text-sm">
          <a href="#about" className="hover:text-sand-200">The home</a>
          <a href="#amenities" className="hover:text-sand-200">Amenities</a>
          <a href="#location" className="hover:text-sand-200">Location</a>
          <a
            href="#book"
            className="bg-sand-50 text-tide-900 px-4 py-2 rounded-full font-medium hover:bg-white"
          >
            Book
          </a>
        </nav>
      </header>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 mt-[18vh] text-sand-50">
        <p className="uppercase tracking-[0.3em] text-xs text-sand-200 mb-4">
          {SITE.address.locality}
        </p>
        <h1 className="text-5xl sm:text-7xl leading-[1.05] max-w-3xl">
          {SITE.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-sand-100">
          {SITE.shortDescription}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#book"
            className="bg-sand-50 text-tide-900 px-7 py-3.5 rounded-full font-medium hover:bg-white transition"
          >
            Check availability
          </a>
          <div className="flex items-center gap-2 text-sand-100">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{SITE.rating}</span>
            <span className="text-sand-200">· {SITE.reviews} reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
