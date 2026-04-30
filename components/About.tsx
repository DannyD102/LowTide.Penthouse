import { Users, BedDouble, Bath, Home } from "lucide-react";
import { SITE } from "@/lib/site";

const stats = [
  { icon: Users, label: "Guests", value: SITE.guests },
  { icon: Home, label: "Bedrooms", value: SITE.bedrooms },
  { icon: BedDouble, label: "Beds", value: SITE.beds },
  { icon: Bath, label: "Baths", value: SITE.baths },
];

export default function About() {
  return (
    <section id="about" className="bg-sand-50 py-20 sm:py-28 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1.4fr_1fr] gap-12 md:gap-20">
        <div>
          <p className="uppercase tracking-[0.2em] text-tide-700 text-xs mb-4">
            The home
          </p>
          <h2 className="text-4xl sm:text-5xl mb-8">
            A whole top floor, just for you.
          </h2>
          <div className="space-y-5 text-lg text-ink/80 leading-relaxed">
            {SITE.longDescription.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="md:pt-16">
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white border border-sand-200 rounded-2xl p-5"
              >
                <Icon className="w-5 h-5 text-tide-700 mb-3" />
                <div className="text-2xl font-display">{value}</div>
                <div className="text-sm text-ink/60">{label}</div>
              </div>
            ))}
          </div>
          <dl className="mt-6 bg-white border border-sand-200 rounded-2xl p-5 text-sm divide-y divide-sand-100">
            <div className="flex justify-between py-2">
              <dt className="text-ink/60">Check-in</dt>
              <dd>{SITE.checkIn}</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-ink/60">Check-out</dt>
              <dd>{SITE.checkOut}</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-ink/60">Minimum stay</dt>
              <dd>{SITE.minNights} nights</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
