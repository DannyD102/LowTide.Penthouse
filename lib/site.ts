export type Amenity = {
  name: string;
  icon:
    | "wifi"
    | "ocean"
    | "kitchen"
    | "parking"
    | "ac"
    | "washer"
    | "tv"
    | "coffee"
    | "elevator";
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export const SITE = {
  name: "LowTide Penthouse",
  tagline: "Top-floor ocean views, two minutes from the sand.",
  shortDescription:
    "A light-filled penthouse perched above the dunes, with a wraparound terrace, a chef's kitchen, and the kind of horizon-line views that make you forget what day it is.",
  longDescription: [
    "Wake to the sound of the surf and coffee on the terrace. LowTide Penthouse occupies the entire top floor of a small 1960s beachfront building, lovingly renovated with linen sofas, blonde-oak floors, and floor-to-ceiling glass that opens out to the Atlantic.",
    "The open-plan living space flows into a marble-counter kitchen stocked for slow mornings or full dinner parties. Two king bedrooms — each with its own bath — sit at opposite ends of the apartment for maximum privacy when traveling with friends or family.",
    "A short walk takes you to the village, the farmers' market, and three of the best restaurants on the coast. The beach is two minutes down the boardwalk; the lighthouse path begins at the front door.",
  ],
  email: "lowtiide.penthouse@gmail.com",
  phone: "+1 (555) 010-0123",
  pricePerNight: 320,
  cleaningFee: 95,
  currency: "USD",
  guests: 4,
  bedrooms: 2,
  beds: 3,
  baths: 2,
  minNights: 2,
  address: {
    line1: "12 Seabreeze Lane",
    locality: "Montauk, NY",
    region: "United States",
  },
  checkIn: "3:00 PM",
  checkOut: "11:00 AM",
  rating: 4.96,
  reviews: 142,
  hero: {
    src: "https://picsum.photos/seed/lowtide-hero/2000/1200",
    alt: "Sunlit penthouse terrace overlooking the ocean at golden hour",
  },
  gallery: [
    { src: "https://picsum.photos/seed/lowtide-1/1600/1100", alt: "Living room with linen sofas and ocean view" },
    { src: "https://picsum.photos/seed/lowtide-2/1200/900", alt: "Marble-counter kitchen with morning light" },
    { src: "https://picsum.photos/seed/lowtide-3/1200/900", alt: "King bedroom with floor-to-ceiling windows" },
    { src: "https://picsum.photos/seed/lowtide-4/1200/900", alt: "Wraparound terrace at sunset" },
    { src: "https://picsum.photos/seed/lowtide-5/1200/900", alt: "Bathroom with walk-in rain shower" },
  ] satisfies GalleryImage[],
  amenities: [
    { name: "Fast Wi‑Fi (300 Mbps)", icon: "wifi" },
    { name: "Direct ocean view", icon: "ocean" },
    { name: "Full chef's kitchen", icon: "kitchen" },
    { name: "Free private parking", icon: "parking" },
    { name: "Central A/C & heat", icon: "ac" },
    { name: "In-unit washer + dryer", icon: "washer" },
    { name: "Smart TV with Netflix", icon: "tv" },
    { name: "Espresso machine", icon: "coffee" },
    { name: "Elevator access", icon: "elevator" },
  ] satisfies Amenity[],
} as const;

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: SITE.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
