import Image from "next/image";
import { MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Location() {
  return (
    <section id="location" className="bg-sand-50 py-20 sm:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="uppercase tracking-[0.2em] text-tide-700 text-xs mb-4">
            Where you'll be
          </p>
          <h2 className="text-4xl sm:text-5xl">{SITE.address.locality}</h2>
        </div>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-8">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-sand-200">
            <Image
              src="https://picsum.photos/seed/lowtide-map/1600/1000?grayscale&blur=1"
              alt="Map view of the neighborhood"
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-tide-900 text-sand-50 rounded-full p-3 shadow-xl">
                <MapPin className="w-6 h-6" />
              </div>
            </div>
          </div>
          <div className="text-lg text-ink/80 leading-relaxed space-y-4">
            <p>
              The penthouse sits on a quiet side street, two minutes on foot
              from the boardwalk and main beach. The village is a ten-minute
              walk along the bluff trail.
            </p>
            <ul className="text-base space-y-2">
              <li className="flex justify-between border-b border-sand-200 py-2">
                <span className="text-ink/60">Beach access</span>
                <span>2 min walk</span>
              </li>
              <li className="flex justify-between border-b border-sand-200 py-2">
                <span className="text-ink/60">Village & dining</span>
                <span>10 min walk</span>
              </li>
              <li className="flex justify-between border-b border-sand-200 py-2">
                <span className="text-ink/60">Lighthouse trail</span>
                <span>At the door</span>
              </li>
              <li className="flex justify-between border-b border-sand-200 py-2">
                <span className="text-ink/60">Nearest airport</span>
                <span>1 hr 40 min</span>
              </li>
            </ul>
            <p className="text-sm text-ink/60 pt-2">
              Exact address shared after booking is confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
