import * as ical from "node-ical";

export type BlockedRange = {
  start: string;
  end: string;
};

export async function getBlockedDates(): Promise<BlockedRange[]> {
  const url = process.env.AIRBNB_ICAL_URL;
  if (!url) {
    console.warn(
      "[availability] AIRBNB_ICAL_URL not set; calendar will not block already-booked dates."
    );
    return [];
  }

  try {
    const data = await ical.async.fromURL(url);
    const ranges: BlockedRange[] = [];
    for (const key of Object.keys(data)) {
      const entry = data[key] as ical.VEvent;
      if (entry?.type !== "VEVENT") continue;
      if (!entry.start || !entry.end) continue;
      ranges.push({
        start: new Date(entry.start).toISOString(),
        end: new Date(entry.end).toISOString(),
      });
    }
    return ranges;
  } catch (err) {
    console.error("[availability] Failed to fetch or parse iCal feed:", err);
    return [];
  }
}
