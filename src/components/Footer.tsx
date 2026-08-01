"use client";

import { useState, useEffect } from "react";

const FOOTER_STUDIOS = [
  {
    city: "London",
    tz: "Europe/London",
    address: "Unit 204, Brickfields,\n37 Cremer St,\nLondon E2 8HD",
    mapsUrl: "https://maps.google.com/?q=37+Cremer+St+London",
  },
  {
    city: "Portland",
    tz: "America/Los_Angeles",
    address: "2175 NW Raleigh St Ste 110,\nPortland, OR 97210,\nUnited States",
    mapsUrl: "https://maps.google.com/?q=2175+NW+Raleigh+St+Portland",
  },
  {
    city: "Milano",
    tz: "Europe/Rome",
    address: "Via Privata Roberto Bracco,\n6, 20159 Milano MI,\nItaly",
    mapsUrl: "https://maps.google.com/?q=Via+Roberto+Bracco+6+Milano",
  },
  {
    city: "Verona",
    tz: "Europe/Rome",
    address: "Via Del Perlar, 100,\n37135 Verona VR,\nItaly",
    mapsUrl: "https://maps.google.com/?q=Via+Del+Perlar+100+Verona",
  },
];

export default function Footer() {
  const [times, setTimes] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const updateTimes = () => {
      const formatted: { [key: string]: string } = {};
      FOOTER_STUDIOS.forEach((studio) => {
        try {
          formatted[studio.city] = new Intl.DateTimeFormat("en-US", {
            timeZone: studio.tz,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date());
        } catch {
          formatted[studio.city] = "12:00:00";
        }
      });
      setTimes(formatted);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-black text-white border-t border-white/10 pt-14 sm:pt-20 pb-10 sm:pb-12 font-sans">
      <div className="max-w-site px-4 sm:px-8 lg:px-12 2xl:px-16 space-y-12 sm:space-y-16">
        {/* Studio Quarter Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 sm:pb-16 border-b border-white/10">
          {FOOTER_STUDIOS.map((studio) => (
            <div key={studio.city} className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl 2xl:text-2xl font-light text-white">{studio.city}</h3>

              <div className="text-xs 2xl:text-base font-light tracking-wide text-gray-400">
                {times[studio.city] || "12:00:00"}
              </div>

              <p className="text-xs 2xl:text-sm text-gray-400 font-light leading-relaxed whitespace-pre-line">
                {studio.address}
              </p>

              <div className="pt-1">
                <a
                  href={studio.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs 2xl:text-sm text-white hover:text-gray-300 transition-colors group"
                >
                  <span className="text-sm font-light group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
                    ↘
                  </span>
                  <span className="underline underline-offset-4">Directions</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Social Stack */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 text-xs 2xl:text-sm text-gray-400">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-3 sm:gap-4 text-gray-300">
              <span>© 2026 APISOMI.</span>
              <span>Proud to be part of Apisomi Network</span>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4 pt-1 font-light">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Legal Information</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
              <a href="#" className="hover:text-white transition-colors">AI Governance</a>
            </div>

            <div className="text-[10px] sm:text-[11px] 2xl:text-xs text-gray-500 font-light pt-2 space-y-1">
              <p>Apisomi Ltd · Registered No. 05144546 · VAT GB 253 587 971 · Unit 204, Brickfields, 37 Cremer Street, London E2 8HD</p>
              <p>Apisomi S.r.l. · Via Roberto Bracco, 6 — 20159 Milano · P.IVA IT 11351580961</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 sm:gap-6 pt-2 lg:pt-0">
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest text-xs 2xl:text-sm font-medium">
              Instagram
            </a>
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest text-xs 2xl:text-sm font-medium">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest text-xs 2xl:text-sm font-medium">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
