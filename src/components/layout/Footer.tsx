import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // The wordmark rises into place, letter by letter, as the page ends.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".footer-letter", {
        yPercent: 105,
        stagger: 0.07,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: wordmarkRef.current,
          start: "top 96%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    // Connect your newsletter provider here.
    setSubscribed(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@BioCipher.com");
    } catch {
      window.location.href = "mailto:hello@BioCipher.com";
    }
  };

  const socialLinks = [
    { label: "𝕏", href: "https://x.com" },
    { label: "in", href: "https://linkedin.com" },
    { label: "◎", href: "https://instagram.com" },
    { label: "f", href: "https://facebook.com" },
  ];

  const navigation = [
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "About us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer
      ref={sectionRef}
      className="on-night relative w-full overflow-hidden bg-night text-white"
    >
      <div className="shell grid grid-cols-1 gap-16 border-t border-white/15 pt-16 pb-20 md:pt-24 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
        {/* LEFT COLUMN */}
        <div className="flex flex-col">
          {/* Main Message */}
          <h3 className="title max-w-[19em] text-[clamp(1.6rem,2.7vw,2.6rem)]">
            Stalled revenue, leaky funnels, stretched leadership.{" "}
            <span>Whatever's holding you back, let's solve it.</span>
          </h3>

          {/* Founder */}
          <div className="mt-8 flex items-center gap-4">
            <img
              src="/team/koraline.png"
              alt="Koraline Spencer"
              className="h-14 w-14 rounded-[18px_4px] object-cover"
            />
            <div>
              <p className="text-base font-semibold">Koraline Spencer</p>
              <p className="text-sm text-white/75">Founder & CEO</p>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-10">
            <a
              href="tel:+15108956500"
              className="text-base text-white/80 transition-colors hover:text-white"
            >
              (510) 895-6500
            </a>

            <button
              onClick={copyEmail}
              type="button"
              className="title mt-2 flex cursor-pointer items-center gap-3 text-xl transition-colors hover:text-sky sm:text-2xl"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px_3px] bg-white/14">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="8" y="8" width="12" height="12" rx="2" />
                  <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                </svg>
              </span>
              hello@biocipher.com
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: newsletter */}
        <div className="flex flex-col">
          <a href="/" className="flex w-fit items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amethyst text-white">
              ✿
            </span>
            <span className="text-lg font-bold tracking-tight">
              BioCipher<span className="align-top text-[9px]">™</span>
            </span>
          </a>
          <p className="mt-3 text-[15px] leading-relaxed text-white/75">
            2847 Mission Street
            <br />
            San Francisco, CA 94110
          </p>

          <h2 className="title mt-10 text-[clamp(1.5rem,2vw,2rem)]">
            Subscribe to
            <br />
            our newsletter.
          </h2>

          <form
            onSubmit={handleSubscribe}
            className="mt-5 flex max-w-[480px] items-center gap-3 border-b border-white/35 pb-3 transition-colors focus-within:border-sky"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Email"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-white/60"
            />
            <button type="submit" className="btn btn-light shrink-0">
              {subscribed ? "Subscribed" : "Subscribe"}
              <span className="h-2 w-2 rounded-full bg-amethyst" />
            </button>
          </form>

          <p className="mt-4 text-sm text-white/75">
            By subscribing, you agree to our{" "}
            <a href="/privacy-policy" className="underline underline-offset-4">
              privacy policy.
            </a>
          </p>
        </div>

        {/* LINKS */}
        <div>
          <p className="mb-4 text-sm text-white/70">Navigation</p>
          <nav className="flex flex-wrap gap-x-7 gap-y-1">
            {navigation.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="title py-1.5 text-lg transition-colors hover:text-sky md:text-xl"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap gap-x-14 gap-y-10">
          {/* Socials */}
          <div>
            <p className="mb-4 text-sm text-white/70">Socials</p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-12 w-12 items-center justify-center rounded-[16px_4px] bg-white/12 text-lg font-semibold transition-[border-radius,background-color,color] duration-500 hover:rounded-[4px_16px] hover:bg-white hover:text-night"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="mb-4 text-sm text-white/70">Legal</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
              <a href="/privacy-policy" className="py-1.5 hover:underline">
                Privacy Policy
              </a>
              <a href="/terms" className="py-1.5 hover:underline">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      <p className="shell pb-6 text-sm text-white/70">
        © 2026 BioCipher All rights reserved.
      </p>

      {/* OVERSIZED WORDMARK */}
      <div
        ref={wordmarkRef}
        className="pointer-events-none overflow-hidden text-center font-title text-[17.4vw] leading-[0.86] font-bold tracking-[-0.06em] whitespace-nowrap select-none [font-stretch:125%]"
      >
        <span className="sr-only">BioCipher</span>
        <span aria-hidden="true" className="-mb-[0.02em] flex justify-center">
          {[..."BioCipher"].map((letter, i) => (
            <span
              key={i}
              className="footer-letter wing-text -mr-[0.05em] inline-block pr-[0.05em] pb-[0.2em]"
              style={{
                backgroundSize: "900% 100%",
                backgroundPosition: `${(i / 8) * 100}% 0`,
              }}
            >
              {letter}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
