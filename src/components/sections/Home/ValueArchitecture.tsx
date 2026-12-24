import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { value, type Values } from "../../../data/dataConfig";

/* One accent per audience, like stains on a slide. */
const accents = ["#95d4f6", "#cda3d8", "#7aaad3", "#a08fc6", "#e4eef8"];
const seed = (n: number) => ((n * 37 + 11) % 29) / 29;

/* Illustrative generative banners: no image files needed. */
function Banner({ kind }: { kind: number }) {
  const c = accents[kind % accents.length];
  const draw = (i: number) => ({
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1 },
    transition: { delay: i * 0.008, duration: 0.4 },
  });
  let art: React.ReactNode;

  if (kind === 0) {
    // ward-by-antibiotic resistance grid
    art = Array.from({ length: 96 }, (_, i) => (
      <motion.rect
        key={i}
        {...draw(i)}
        x={14 + (i % 24) * 24}
        y={16 + Math.floor(i / 24) * 33}
        width={20}
        height={28}
        rx={4}
        fill={c}
        fillOpacity={0.1 + seed(i) * 0.85}
      />
    ));
  } else if (kind === 1 || kind === 3) {
    // phage-host network / knowledge graph
    const pts = Array.from({ length: 22 }, (_, i) => [
      30 + i * 26,
      25 + seed(i * (kind + 2)) * 110,
    ]);
    art = pts.map(([x, y], i) => (
      <g key={i}>
        {[1, kind === 1 ? 3 : 5].map(
          (s) =>
            pts[i + s] && (
              <motion.line
                key={s}
                x1={x}
                y1={y}
                x2={pts[i + s][0]}
                y2={pts[i + s][1]}
                stroke={c}
                strokeOpacity={0.3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: i * 0.03 }}
              />
            ),
        )}
        <motion.circle
          {...draw(i * 3)}
          cx={x}
          cy={y}
          r={i % 5 === 0 ? 9 : 4}
          fill={c}
        />
      </g>
    ));
  } else if (kind === 2) {
    // sentinel sites raising alerts
    art = [
      [110, 80],
      [300, 55],
      [480, 100],
    ].map(([x, y], s) => (
      <g key={s}>
        <circle cx={x} cy={y} r={6} fill={c} />
        {[0, 1, 2].map((r) => (
          <motion.circle
            key={r}
            cx={x}
            cy={y}
            fill="none"
            stroke={c}
            initial={{ r: 8, opacity: 0.8 }}
            animate={{ r: 75, opacity: 0 }}
            transition={{ duration: 3, delay: r + s * 0.4, repeat: Infinity }}
          />
        ))}
      </g>
    ));
  } else {
    // three horizons
    art = ["Services", "Intelligence SaaS", "Therapeutic IP"].map(
      (label, i) => (
        <g key={label}>
          <motion.rect
            x={30 + i * 185}
            width={170}
            rx={6}
            fill={c}
            fillOpacity={0.3 + i * 0.3}
            initial={{ height: 0, y: 160 }}
            animate={{ height: 45 + i * 35, y: 115 - i * 35 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
          />
          <text x={42 + i * 185} y={145} fontSize={14} fill="#07182B">
            {label}
          </text>
        </g>
      ),
    );
  }

  return (
    <svg
      viewBox="0 0 600 160"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      className="h-32 w-full bg-[#2e2558] sm:h-32"
    >
      {art}
    </svg>
  );
}

function Panel({
  item,
  index,
  onCta,
}: {
  item: Values;
  index: number;
  onCta?: (v: Values) => void;
}) {
  return (
    <article className="petal overflow-hidden bg-[linear-gradient(#2e2558_50%,#fff_50%)]">
      <Banner kind={index} />
      <div className="bg-paper p-6 break-words sm:p-10">
        <h3
          className={"title max-w-[24em] text-2xl text-ink xl:text-[2rem] xl:!leading-[1.1]"}
        >
          {item.title}
        </h3>
        <p className="mt-4 max-w-[44em] text-base leading-relaxed text-ink-2">
          {item.description}
        </p>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {item.outcome.map((o, i) => (
            <motion.li
              key={o}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="flex gap-3 py-3 text-[15px] text-ink"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full ring-1 ring-ink/30"
                style={{ background: accents[index % accents.length] }}
              />
              {o.replace(/->/g, "→")}
            </motion.li>
          ))}
        </ul>
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onCta?.(item)}
          className="btn btn-night mt-7 text-left"
        >
          {item.CTA}
        </motion.button>
      </div>
    </article>
  );
}

function Heading() {
  return (
    <h2
      className={"display max-w-[19em] !text-[clamp(1.85rem,3.5vw,3.5rem)] text-white"}
    >
      Built for Decision-Makers Across the Infectious Disease Ecosystem
    </h2>
  );
}

function Tab({
  label,
  index,
  active,
  fill,
  onClick,
}: {
  label: string;
  index: number;
  active: boolean;
  fill?: MotionValue<number>;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`relative w-full cursor-pointer py-3 pr-2 pl-5 text-left text-[15px] leading-snug sm:py-5 sm:pr-4 sm:pl-7 sm:text-lg transition-colors ${active ? "text-white" : "text-white/65 hover:text-white"}`}
    >
      {active && (
        <motion.span
          layoutId="va-active"
          className="absolute inset-0 rounded-[24px_6px] bg-white/10"
        />
      )}
      <span className="absolute inset-y-4 left-2.5 w-1 overflow-hidden rounded-full bg-white/20">
        <motion.span
          className="block h-full origin-top"
          style={{
            background: accents[index % accents.length],
            scaleY: fill ?? (active ? 1 : 0),
          }}
        />
      </span>
      <span className="relative font-medium">{label}</span>
    </button>
  );
}

/* Desktop: the section pins and scroll position selects the audience. */
function ScrollTab({
  progress,
  index,
  ...p
}: {
  progress: MotionValue<number>;
  index: number;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  const n = value.length;
  const fill = useTransform(progress, [index / n, (index + 1) / n], [0, 1]);
  return <Tab {...p} index={index} fill={fill} />;
}

function Pinned({
  onCta,
  navHeight,
}: {
  onCta?: (v: Values) => void;
  navHeight: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${navHeight}px`, "end end"],
  });
  const pick = (p: number) =>
    setActive(
      Math.max(0, Math.min(value.length - 1, Math.floor(p * value.length))),
    );
  useMotionValueEvent(scrollYProgress, "change", pick);
  useEffect(() => pick(scrollYProgress.get()), []);

  // Clicking scrolls to the matching point, so both inputs share one state.
  const go = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({
      top:
        top +
        ((i + 0.5) / value.length) *
          (el.offsetHeight - window.innerHeight + navHeight),
      behavior: "smooth",
    });
  };

  return (
    <div ref={ref} style={{ height: `${value.length * 80 + 100}vh` }}>
      <div
        className="sticky flex flex-col justify-center gap-9"
        style={{ top: navHeight, height: `calc(100vh - ${navHeight}px)` }}
      >
        <div className="shell">
          <Heading />
        </div>
        <div className="shell grid grid-cols-[minmax(260px,0.42fr)_1fr] items-start gap-12">
          <nav aria-label="Audiences" className="space-y-1">
            {value.map((v, i) => (
              <ScrollTab
                key={v.tag}
                index={i}
                label={v.tag}
                active={i === active}
                progress={scrollYProgress}
                onClick={() => go(i)}
              />
            ))}
          </nav>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.22 }}
            >
              <Panel item={value[active]} index={active} onCta={onCta} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* Smaller or shorter screens and reduced motion: left rail stays put, panels scroll beside it. */
function Stacked({
  onCta,
  navHeight,
}: {
  onCta?: (v: Values) => void;
  navHeight: number;
}) {
  const [active, setActive] = useState(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  return (
    <div className="shell pt-24 pb-16">
      <Heading />
      <div className="mt-10 grid gap-6 sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
        <nav
          aria-label="Audiences"
          className="top-24 space-y-1 self-start sm:sticky"
        >
          {value.map((v, i) => (
            <Tab
              key={v.tag}
              label={v.tag}
              index={i}
              active={i === active}
              onClick={() =>
                panels.current[i]?.scrollIntoView({
                  behavior: reduce ? "auto" : "smooth",
                })
              }
            />
          ))}
        </nav>
        <div className="space-y-6">
          {value.map((v, i) => (
            <motion.div
              key={v.tag}
              ref={(el) => {
                panels.current[i] = el;
              }}
              style={{ scrollMarginTop: navHeight + 16 }}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-45% 0px -45% 0px" }}
            >
              <Panel item={v} index={i} onCta={onCta} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ValueArchitecture({
  onCta,
  navHeight = 80,
}: {
  onCta?: (v: Values) => void;
  navHeight?: number; // height of your sticky site nav, in px
}) {
  const reduce = useReducedMotion();
  const [roomy, setRoomy] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      `(min-width: 1024px) and (min-height: ${780 + navHeight}px)`,
    );
    const sync = () => setRoomy(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [navHeight]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Tailored Value Architecture"
        className="on-night under-sheet"
      >
        {roomy && !reduce ? (
          <Pinned onCta={onCta} navHeight={navHeight} />
        ) : (
          <Stacked onCta={onCta} navHeight={navHeight} />
        )}
      </section>
    </MotionConfig>
  );
}
