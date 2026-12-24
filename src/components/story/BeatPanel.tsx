import type { Beat } from "./script";
import { CHAPTERS } from "./script";

export interface Controls {
  aiView: boolean;
  setAiView: (value: boolean) => void;
  audience: "clinician" | "patient";
  setAudience: (value: "clinician" | "patient") => void;
}

const AUDIENCE = {
  clinician: "For clinicians: more information to guide treatment choice.",
  patient: "For patients: less guesswork about what is making them unwell.",
};

function Toggle({
  options,
  value,
  onChange,
}: {
  options: [string, string][];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="inline-flex rounded-[18px_5px] bg-white/10 p-1.5 backdrop-blur-md">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className="min-h-11 cursor-pointer rounded-[13px_3px] px-5 text-sm font-medium text-white/80 transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-night"
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default function BeatPanel({
  beat,
  controls,
  heading,
}: {
  beat: Beat;
  controls: Controls;
  heading: "h1" | "h2";
}) {
  const chapter = CHAPTERS[beat.chapter];
  const Heading = heading;
  return (
    <div className="beat-copy max-w-xl">
      <p className="mb-3 text-sm font-semibold text-sky sm:mb-6 sm:text-base">
        Chapter {chapter.number} · {chapter.title}
      </p>
      <Heading className="beat-title display !text-[clamp(1.75rem,3.6vw,3.75rem)]">
        {beat.title}
      </Heading>
      <p className="mt-3 max-w-[30em] text-[15px] leading-relaxed text-white/80 sm:mt-6 sm:text-xl">
        {beat.body}
      </p>

      {beat.extra === "cue" && (
        <p className="mt-8 animate-pulse text-base font-medium text-orchid">
          Scroll to decode ↓
        </p>
      )}

      {beat.station && (
        <details className="petal-sm mt-5 max-w-md border border-white/12 bg-white/8 p-4 text-white/85 backdrop-blur-md sm:mt-8 sm:p-5">
          <summary className="cursor-pointer text-[15px] font-semibold text-orchid">
            {beat.station.name}: what it tells a doctor
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed">{beat.station.tells}</p>
        </details>
      )}

      {beat.extra === "aiToggle" && (
        <div className="mt-5">
          <Toggle
            options={[
              ["raw", "Raw data"],
              ["ai", "AI view"],
            ]}
            value={controls.aiView ? "ai" : "raw"}
            onChange={(id) => controls.setAiView(id === "ai")}
          />
        </div>
      )}

      {beat.extra === "audience" && (
        <div className="mt-5">
          <Toggle
            options={[
              ["clinician", "Clinician"],
              ["patient", "Patient"],
            ]}
            value={controls.audience}
            onChange={(id) => controls.setAudience(id as Controls["audience"])}
          />
          <p className="mt-4 text-[15px] text-white/80">
            {AUDIENCE[controls.audience]}
          </p>
        </div>
      )}

      {beat.extra === "network" && (
        <p className="mt-5 text-sm text-white/80">
          Schematic view, not a map of current sites.
        </p>
      )}

      {beat.extra === "ctas" && (
        <div className="mt-6 flex flex-wrap gap-2.5 max-sm:mt-5 max-sm:gap-2 max-sm:[&_.btn]:px-4 max-sm:[&_.btn]:text-sm sm:mt-9">
          <a
            href="#services"
            className="btn btn-light"
          >
            Send a sample
          </a>
          <a
            href="/contact"
            className="btn btn-line"
          >
            Partner with us
          </a>
          <a
            href="/contact"
            className="btn btn-line"
          >
            Own a franchise
          </a>
        </div>
      )}
    </div>
  );
}
