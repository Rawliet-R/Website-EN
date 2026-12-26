import Link from "next/link";
import Icon from "./Icon";

// English edition: a single featured app, so no carousel.
const SLIDE = {
  app: "MNN Learning",
  appSuffix: "Sora",
  title: "Learn Japanese, Step by Step",
  description:
    "Minna no Nihongo I & II vocabulary, grammar, kanji, reading practice, and JLPT/JFT exam simulations, all in one app.",
  cta: { label: "Download App", href: "/apk" },
  logo: "/icons/logo-mnn.png"
};

export default function Hero() {
  const slide = SLIDE;

  return (
    <section className="relative overflow-hidden bg-white hero-sec">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-100 pointer-events-none"
        style={{ backgroundImage: "url(/brand/ornament-light-biru.jpeg)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -left-16 top-10 w-56 h-56 rounded-full border border-primary/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute left-10 top-28 w-32 h-32 rounded-full border border-primary/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 -top-16 w-44 h-44 rounded-full border border-primary/15 pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="container-edge pt-10 pb-8 sm:py-20 relative">
        <div className="rounded-xl2 hero-card-bg border border-white overflow-hidden glow-card">
          <div className="grid sm:grid-cols-[1.1fr_0.9fr] items-center">
            <div className="hero-text-pad px-6 pt-2 sm:p-10 order-2 sm:order-1 text-center sm:text-left">
              <p className="eyebrow !text-primary mb-4 flex items-baseline justify-center sm:justify-start gap-2">
                <span>{slide.app}</span>
                <span className="font-script normal-case tracking-normal text-xl leading-none text-primary">
                  {slide.appSuffix}
                </span>
              </p>
              <h1 className="font-display font-extrabold text-ink text-2xl sm:text-3xl lg:text-[2.2rem] leading-tight tracking-tight">
                {slide.title}
              </h1>
              <p className="mt-4 text-ink-soft text-sm sm:text-base max-w-sm mx-auto sm:mx-0 leading-relaxed">
                {slide.description}
              </p>
              <Link href={slide.cta.href} className="btn-accent mt-6 inline-flex">
                <Icon name="download" className="w-4 h-4" />
                {slide.cta.label}
              </Link>
            </div>

            <div className="order-1 sm:order-2 pt-8 pb-4 px-7 sm:p-10 flex items-center justify-center">
              <div className="relative w-full max-w-[150px] sm:max-w-[240px]">
                <div className="pt-[100%]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={slide.logo}
                    alt={`${slide.app} ${slide.appSuffix} logo`}
                    className="w-full h-full object-contain rounded-[22%] shadow-pop"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex sm:hidden flex-col items-center gap-1 mt-5 text-ink-soft">
          <span className="text-[0.65rem] font-medium uppercase tracking-wide">Scroll to explore</span>
          <Icon name="chevronDown" className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
