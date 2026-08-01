"use client";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex flex-col justify-between pt-28 sm:pt-36 lg:pt-44 pb-10 sm:pb-16 px-4 sm:px-8 lg:px-12 2xl:px-16 max-w-site bg-black text-white overflow-hidden">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* Dark Vignette Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />
      </div>

      <div className="relative z-10 my-auto py-10 sm:py-16">
        <h1 className="text-fluid-hero font-light tracking-tight text-white leading-[1.01] lowercase font-sans drop-shadow-lg">
          your creative laboratory
        </h1>
      </div>

      {/* Down chevron button linking to #our-work */}
      <div className="relative z-10 flex justify-end pt-6">
        <a
          href="#our-work"
          aria-label="Scroll down to our work"
          className="group flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 2xl:w-20 2xl:h-20 rounded-full border border-white/30 hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-white backdrop-blur-sm bg-black/20"
        >
          <span className="text-xl sm:text-2xl 2xl:text-3xl font-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
            ↘
          </span>
        </a>
      </div>
    </section>
  );
}
