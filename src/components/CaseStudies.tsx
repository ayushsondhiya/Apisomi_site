"use client";

import { useState } from "react";

interface CaseStudyItem {
  name: string;
  tags: string[];
}

const BRANDS: CaseStudyItem[] = [
  { name: "D&G", tags: ["Hero Visuals"] },
  { name: "Bang & Olufsen", tags: ["Hero Visuals"] },
  { name: "Coca-Cola", tags: ["Content Solutions", "XR"] },
  { name: "Mattel", tags: ["Applied R&D", "Hero Visuals", "Content Solutions", "XR"] },
  { name: "Nike", tags: ["Applied R&D", "Hero Visuals", "Content Solutions", "XR"] },
  { name: "Procter & Gamble", tags: ["Applied R&D", "Content Solutions"] },
  { name: "Microsoft", tags: ["Applied R&D", "XR"] },
  { name: "Philips", tags: ["Applied R&D", "Content Solutions"] },
  { name: "RH", tags: ["Content Solutions"] },
  { name: "Netflix", tags: ["Hero Visuals", "Content Solutions"] },
  { name: "M&S", tags: ["Content Solutions", "Hero Visuals", "XR"] },
  { name: "Tommy Hilfiger", tags: ["Hero Visuals", "Content Solutions", "Applied R&D"] },
  { name: "Calvin Klein", tags: ["Hero Visuals", "Content Solutions"] },
  { name: "Bob's Red Mill", tags: ["Hero Visuals", "Applied R&D", "Content Solutions"] },
  { name: "Dyson", tags: ["Hero Visuals"] },
  { name: "Ooni", tags: ["Hero Visuals", "Content Solutions"] },
  { name: "GHD", tags: ["Hero Visuals", "XR", "Content Solutions"] },
  { name: "Revlon", tags: ["Hero Visuals"] },
  { name: "Elizabeth Arden", tags: ["Hero Visuals"] },
  { name: "Red Bull", tags: ["XR"] },
  { name: "EA", tags: ["Hero Visuals"] },
  { name: "UEFA", tags: ["XR"] },
  { name: "Honeywell", tags: ["Hero Visuals", "XR"] },
  { name: "Pfister", tags: ["Applied R&D", "Content Solutions", "Hero Visuals"] },
];

export default function CaseStudies() {
  const [activeBrand, setActiveBrand] = useState<string | null>(null);

  return (
    <section id="our-work" className="py-16 sm:py-24 2xl:py-36 bg-[#0a0a0c] text-white border-t border-white/10 font-sans">
      <div className="max-w-site px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 2xl:gap-24">
          {/* Left Sticky Description */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-4 sm:space-y-6 self-start">
            <span className="text-xs 2xl:text-sm font-medium tracking-widest text-gray-400 uppercase">
              + Our Work
            </span>

            <h2 className="text-fluid-heading font-light leading-tight text-white">
              Creative built with craft, for brands that care how they are perceived.
            </h2>

            <p className="text-gray-400 font-light text-sm sm:text-base 2xl:text-xl leading-relaxed max-w-lg">
              Get in touch to see our work, workshop ideas, or just learn more.
            </p>
          </div>

          {/* Right Brand List */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            {BRANDS.map((brand, idx) => {
              const isHovered = activeBrand === brand.name;

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveBrand(brand.name)}
                  onMouseLeave={() => setActiveBrand(null)}
                  className="group py-3 sm:py-4 border-b border-white/10 hover:border-white/40 transition-colors cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <h3
                      className={`text-fluid-brand font-light transition-colors duration-200 ${
                        isHovered ? "text-white font-normal" : "text-gray-400"
                      }`}
                    >
                      {brand.name}
                    </h3>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {brand.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="text-[10px] sm:text-xs 2xl:text-sm font-medium uppercase tracking-wider text-gray-400 border border-white/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full group-hover:border-white/30 group-hover:text-gray-200 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
