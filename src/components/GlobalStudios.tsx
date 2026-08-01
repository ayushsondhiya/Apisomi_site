"use client";

import { useState, useEffect } from "react";

interface Studio {
  name: string;
  tz: string;
}

const STUDIOS_LIST: Studio[] = [
  { name: "London", tz: "Europe/London" },
  { name: "Portland", tz: "America/Los_Angeles" },
  { name: "Milano", tz: "Europe/Rome" },
  { name: "Verona", tz: "Europe/Rome" },
];

export default function GlobalStudios() {
  const [times, setTimes] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const updateTime = () => {
      const formattedTimes: { [key: string]: string } = {};
      STUDIOS_LIST.forEach((studio) => {
        try {
          formattedTimes[studio.name] = new Intl.DateTimeFormat("en-US", {
            timeZone: studio.tz,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date());
        } catch {
          formattedTimes[studio.name] = "12:00:00";
        }
      });
      setTimes(formattedTimes);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="the-lab" className="py-16 sm:py-24 2xl:py-36 bg-black text-white border-t border-white/10 font-sans">
      <div className="max-w-site px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 2xl:gap-24 items-center">
          {/* Left Video Reel Box */}
          <div className="lg:col-span-6 relative aspect-video bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            >
              <source src="/nav.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50" />
            <div className="relative z-10 text-center space-y-2 p-6">
              <span className="text-xs 2xl:text-sm font-medium tracking-widest text-gray-300 uppercase">
                Global Studio Reel
              </span>
              <h4 className="text-xl sm:text-2xl 2xl:text-4xl font-light text-white">
                APISOMI LABS
              </h4>
            </div>
          </div>

          {/* Right Content & Clocks */}
          <div className="lg:col-span-6 space-y-8 sm:space-y-10">
            <div className="space-y-3 sm:space-y-4">
              <span className="text-xs 2xl:text-sm font-medium uppercase tracking-widest text-gray-400">
                + The Lab
              </span>
              <h2 className="text-fluid-heading font-light leading-tight text-white">
                A global studio, working as an extension of your team.
              </h2>
            </div>

            {/* 4 Studio Items */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-4 border-t border-white/10">
              {STUDIOS_LIST.map((studio) => (
                <div key={studio.name} className="space-y-1">
                  <h3 className="text-lg sm:text-xl 2xl:text-2xl font-medium text-white">{studio.name}</h3>
                  <div className="text-xs sm:text-sm 2xl:text-lg font-light tracking-wide text-gray-400">
                    {times[studio.name] || "12:00:00"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
