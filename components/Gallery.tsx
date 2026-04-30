import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Gallery() {
  const [feature, ...rest] = SITE.gallery;
  return (
    <section className="bg-sand-50 py-16 sm:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4">
          <div className="md:col-span-2 md:row-span-2 relative aspect-[4/3] md:aspect-auto md:h-full overflow-hidden rounded-2xl">
            <Image
              src={feature.src}
              alt={feature.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {rest.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
