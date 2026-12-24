import React, { lazy, Suspense, type RefObject } from "react";

// If the 3D chunk cannot load, the photograph alone still makes a complete hero.
const HelixScene = lazy(() =>
  import("./HelixScene").catch(() => ({ default: () => <></> })),
);

const heroStatement = "Every Living System Holds a Code. BioCipher Decodes It.";

const HeroSection: React.FC<{ progress: RefObject<number> }> = ({
  progress,
}) => {
  return (
    <section
      data-hero
      className="on-night absolute inset-0 z-10 h-full w-full overflow-hidden bg-night"
    >
      {/* Photograph, then the helix whose drops refract it */}
      <div data-hero-visual className="absolute inset-0">
        <div className="hero-photo absolute inset-y-0 right-0 left-0 bg-[url('/hero-flower-night.jpg')] bg-cover bg-[42%_50%] opacity-55 md:left-[30%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/50" />
      </div>
      <Suspense fallback={null}>
        <HelixScene progress={progress} className="absolute inset-0" />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/90 via-night/45 to-transparent md:bg-gradient-to-r md:from-night/75 md:via-night/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-night via-night/60 to-transparent md:block" />
      <div data-hero-veil className="absolute inset-0 bg-night opacity-0" />

      {/* Initial Hero Content */}
      <div
        data-hero-content
        className="absolute inset-0 z-10 flex flex-col justify-end pt-24 pb-8 text-white md:pb-12"
      >
        <div className="shell">
          <h1 className="font-title text-[clamp(2.1rem,10.4vw,4rem)] leading-[1.02] tracking-[-0.045em] [font-stretch:125%] md:text-[clamp(3rem,5.9vw,7.25rem)]">
            <span className="hero-line font-light">Decoding Pathogens.</span>
            <span className="hero-line font-bold">Advancing Healthcare.</span>
          </h1>

          <div className="hero-after mt-6 grid gap-7 md:mt-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div>
              <p className="max-w-[640px] text-[15px] leading-[1.55] text-white/85 md:text-lg">
                BioCipher.ai transforms biological and clinical data into
                actionable intelligence for infectious disease detection,
                antimicrobial resistance (AMR) surveillance, precision care, and
                next-generation therapeutic discovery.
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 md:mt-8">
                <a href="#services" className="btn btn-light">
                  Explore Our Platform
                  <span className="h-2 w-2 rounded-full bg-amethyst" />
                </a>
                <a href="/contact" className="btn btn-line">
                  Become a Partner <span>→</span>
                </a>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 lg:pb-1">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((item) => (
                  <img
                    key={item}
                    src={`/trust/avatar-${item}.png`}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-night bg-night-3 object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="mb-1.5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <span key={item} className="h-2 w-2 rounded-full bg-sky" />
                  ))}
                </div>
                <p className="max-w-[210px] text-[13px] leading-snug text-white/85">
                  Trusted by 50+ research and healthcare partners
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final Hero Statement */}
      <div
        data-hero-statement
        className="pointer-events-none absolute inset-0 z-20 flex items-center text-white opacity-0"
      >
        <h2 className="shell font-title text-[clamp(2.4rem,6.3vw,7.5rem)] leading-[1.02] font-semibold tracking-[-0.045em] [font-stretch:125%]">
          {heroStatement.split(" ").map((word, index) => (
            <span
              key={`${word}-${index}`}
              data-hero-word
              className="mr-[0.22em] inline-block"
            >
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
};

export default HeroSection;
