"use client";

import { useMemo, useState } from "react";
import { DayPicker, type DateRange, type Matcher } from "react-day-picker";
import { differenceInCalendarDays, format } from "date-fns";
import { Users, Calendar as CalendarIcon } from "lucide-react";
import { SITE, formatCurrency } from "@/lib/site";
import type { BlockedRange } from "@/lib/availability";

type Props = {
  blockedRanges: BlockedRange[];
};

export default function BookingForm({ blockedRanges }: Props) {
  const [range, setRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const disabledMatchers = useMemo<Matcher[]>(() => {
    const matchers: Matcher[] = [{ before: today }];
    for (const r of blockedRanges) {
      matchers.push({ from: new Date(r.start), to: new Date(r.end) });
    }
    return matchers;
  }, [today, blockedRanges]);

  const nights =
    range?.from && range?.to
      ? Math.max(0, differenceInCalendarDays(range.to, range.from))
      : 0;

  const stayTotal = nights * SITE.pricePerNight;
  const grandTotal = nights > 0 ? stayTotal + SITE.cleaningFee : 0;

  const minNightsOk = nights >= SITE.minNights;
  const formValid = Boolean(range?.from && range?.to && minNightsOk && name.trim());

  const buildMailto = () => {
    if (!range?.from || !range?.to) return "#";
    const checkIn = format(range.from, "EEE, MMM d, yyyy");
    const checkOut = format(range.to, "EEE, MMM d, yyyy");
    const subject = `Booking inquiry: ${SITE.name} (${format(range.from, "MMM d")}–${format(range.to, "MMM d")})`;
    const body = [
      `Hi,`,
      ``,
      `I'd like to book ${SITE.name}.`,
      ``,
      `Name: ${name}`,
      `Guests: ${guests}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Nights: ${nights}`,
      `Estimated total: ${formatCurrency(grandTotal)} (${formatCurrency(SITE.pricePerNight)} × ${nights} + ${formatCurrency(SITE.cleaningFee)} cleaning)`,
      ``,
      notes.trim() ? `Notes: ${notes.trim()}` : `Notes: —`,
      ``,
      `Thanks!`,
    ].join("\n");
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 bg-sand-50 text-ink rounded-3xl p-6 sm:p-10 shadow-2xl">
      <div className="flex justify-center">
        <DayPicker
          mode="range"
          selected={range}
          onSelect={setRange}
          disabled={disabledMatchers}
          numberOfMonths={2}
          pagedNavigation
          className="rdp-root"
        />
      </div>

      <div className="flex flex-col">
        <div className="mb-5">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display">
              {formatCurrency(SITE.pricePerNight)}
            </span>
            <span className="text-ink/60">/ night</span>
          </div>
          <p className="text-sm text-ink/60 mt-1">
            Minimum stay: {SITE.minNights} nights · Cleaning fee{" "}
            {formatCurrency(SITE.cleaningFee)}
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-sand-200 rounded-xl px-4 py-3 bg-white">
              <label className="text-xs uppercase tracking-wide text-ink/50 flex items-center gap-1.5">
                <CalendarIcon className="w-3 h-3" /> Check-in
              </label>
              <div className="font-medium mt-1">
                {range?.from ? format(range.from, "MMM d, yyyy") : "Select date"}
              </div>
            </div>
            <div className="border border-sand-200 rounded-xl px-4 py-3 bg-white">
              <label className="text-xs uppercase tracking-wide text-ink/50 flex items-center gap-1.5">
                <CalendarIcon className="w-3 h-3" /> Check-out
              </label>
              <div className="font-medium mt-1">
                {range?.to ? format(range.to, "MMM d, yyyy") : "Select date"}
              </div>
            </div>
          </div>

          <div className="border border-sand-200 rounded-xl px-4 py-3 bg-white">
            <label htmlFor="guests" className="text-xs uppercase tracking-wide text-ink/50 flex items-center gap-1.5">
              <Users className="w-3 h-3" /> Guests
            </label>
            <select
              id="guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-transparent font-medium mt-1 outline-none"
            >
              {Array.from({ length: SITE.guests }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-sand-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-tide-500"
          />

          <textarea
            placeholder="Anything we should know? (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full border border-sand-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-tide-500 resize-none"
          />
        </div>

        {nights > 0 && (
          <dl className="mt-5 text-sm space-y-2 border-t border-sand-200 pt-5">
            <div className="flex justify-between">
              <dt className="text-ink/70">
                {formatCurrency(SITE.pricePerNight)} × {nights}{" "}
                {nights === 1 ? "night" : "nights"}
              </dt>
              <dd>{formatCurrency(stayTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/70">Cleaning fee</dt>
              <dd>{formatCurrency(SITE.cleaningFee)}</dd>
            </div>
            <div className="flex justify-between font-medium border-t border-sand-200 pt-2 mt-2">
              <dt>Estimated total</dt>
              <dd>{formatCurrency(grandTotal)}</dd>
            </div>
          </dl>
        )}

        {nights > 0 && !minNightsOk && (
          <p className="mt-3 text-sm text-red-700">
            Minimum stay is {SITE.minNights} nights.
          </p>
        )}

        <a
          href={formValid ? buildMailto() : undefined}
          aria-disabled={!formValid}
          onClick={(e) => {
            if (!formValid) e.preventDefault();
          }}
          className={`mt-6 inline-flex justify-center items-center px-6 py-4 rounded-full font-medium text-center transition ${
            formValid
              ? "bg-tide-900 text-sand-50 hover:bg-tide-700"
              : "bg-sand-200 text-ink/40 cursor-not-allowed"
          }`}
        >
          Request to book
        </a>
        <p className="mt-3 text-xs text-ink/50 text-center">
          You'll be sending an inquiry — no payment is taken yet.
        </p>
      </div>
    </div>
  );
}
