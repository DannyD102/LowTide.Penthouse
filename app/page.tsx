import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Amenities from "@/components/Amenities";
import Location from "@/components/Location";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { getBlockedDates } from "@/lib/availability";

export const revalidate = 3600;

export default async function Home() {
  const blockedRanges = await getBlockedDates();

  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Amenities />
      <Location />
      <section id="book" className="bg-tide-900 text-sand-50 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="uppercase tracking-[0.2em] text-tide-300 text-xs mb-3">
              Reserve your stay
            </p>
            <h2 className="text-4xl sm:text-5xl">Request to book</h2>
            <p className="mt-4 text-sand-200 max-w-xl mx-auto">
              Pick your dates and party size. Submitting opens your email app
              with a pre-filled inquiry — I usually reply within a few hours.
            </p>
          </div>
          <BookingForm blockedRanges={blockedRanges} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
