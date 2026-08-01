"use client";

const SERVICES_DATA = [
  {
    title: "Motion & Still",
    description: "Visuals at the speed of culture, and narratives that truly resonate.",
  },
  {
    title: "Content Solutions",
    description: "Scaling creative production across sku, product-lines, channels, and markets.",
  },
  {
    title: "Brand Experiences",
    description: "Immersive, participatory experiences that build virtual on physical.",
  },
  {
    title: "Applied R&D",
    description: "Brand partnership to innovate creative production across people, processes and tools.",
  },
];

export default function Services() {
  return (
    <section id="what-we-do" className="py-16 sm:py-24 2xl:py-36 bg-white text-black font-sans">
      <div className="max-w-site px-4 sm:px-8 lg:px-12 2xl:px-16 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="space-y-4 max-w-5xl">
          <span className="text-xs 2xl:text-sm font-medium uppercase tracking-widest text-gray-500">
            + What We Do
          </span>

          <h2 className="text-fluid-heading font-light leading-tight text-black">
            We craft key visuals that convert.<br />
            Content solutions that deliver.<br />
            Experiences that connect.
          </h2>
        </div>

        {/* 4 Quarter Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 2xl:gap-16 pt-6 border-t border-gray-200">
          {SERVICES_DATA.map((item, idx) => (
            <div key={idx} className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl 2xl:text-2xl font-semibold tracking-tight text-black">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-lg text-gray-600 font-light leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
