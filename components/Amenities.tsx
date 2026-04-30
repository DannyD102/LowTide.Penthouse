import {
  Wifi,
  Waves,
  ChefHat,
  Car,
  Snowflake,
  WashingMachine,
  Tv,
  Coffee,
  ArrowUpDown,
  type LucideIcon,
} from "lucide-react";
import { SITE, type Amenity } from "@/lib/site";

const ICONS: Record<Amenity["icon"], LucideIcon> = {
  wifi: Wifi,
  ocean: Waves,
  kitchen: ChefHat,
  parking: Car,
  ac: Snowflake,
  washer: WashingMachine,
  tv: Tv,
  coffee: Coffee,
  elevator: ArrowUpDown,
};

export default function Amenities() {
  return (
    <section id="amenities" className="bg-sand-100 py-20 sm:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="uppercase tracking-[0.2em] text-tide-700 text-xs mb-4">
            What's inside
          </p>
          <h2 className="text-4xl sm:text-5xl">Everything you need.</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5">
          {SITE.amenities.map((a) => {
            const Icon = ICONS[a.icon];
            return (
              <li
                key={a.name}
                className="flex items-center gap-4 py-4 border-b border-sand-200"
              >
                <Icon className="w-5 h-5 text-tide-700 shrink-0" />
                <span className="text-ink/85">{a.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
