import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-tide-900 text-sand-200 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-sm">
        <div>
          <div className="font-display text-lg text-sand-50">{SITE.name}</div>
          <div className="text-sand-300">{SITE.address.locality}</div>
        </div>
        <div className="flex flex-col sm:items-end gap-1">
          <a href={`mailto:${SITE.email}`} className="hover:text-sand-50">
            {SITE.email}
          </a>
          <span>{SITE.phone}</span>
          <span className="text-sand-300">© {new Date().getFullYear()} {SITE.name}</span>
        </div>
      </div>
    </footer>
  );
}
