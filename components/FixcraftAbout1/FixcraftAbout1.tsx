'use client';
import { WebsiteIcon, resolveWebsiteIconName } from "../../../lib/websiteIcons";
function ensureFixcraftTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("fixcraft-fonts")) {
    const link = document.createElement("link");
    link.id = "fixcraft-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap";
    document.head.appendChild(link);
  }
  let style = document.getElementById("fixcraft-theme");
  if (!style) {
    style = document.createElement("style");
    style.id = "fixcraft-theme";
    document.head.appendChild(style);
  }
  style.textContent = ".font-fixcraft{font-family:var(--font-body,\"Plus Jakarta Sans\",Arial,Helvetica,sans-serif)}.font-fixcraft-display{font-family:var(--font-heading,\"Space Grotesk\",\"Plus Jakarta Sans\",sans-serif)}.font-fixcraft-oswald{font-family:\"Oswald\",Impact,sans-serif}@keyframes navbar-enter{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}.animate-navbar-enter{animation:navbar-enter .55s cubic-bezier(.22,1,.36,1) both}@media (prefers-reduced-motion:reduce){.animate-navbar-enter{animation:none}}[data-site-theme-root] [class~='bg-[#F97316]'],[data-site-theme-root] [class~='bg-[#FB923C]']{background-color:var(--secondary-bg,#F97316)!important}[data-site-theme-root] [class~='hover:bg-[#FB923C]']:hover{background-color:color-mix(in srgb,var(--secondary-bg,#F97316) 85%,white)!important;color:#0F172A!important}[data-site-theme-root] [class~='hover:text-white']:hover{color:#ffffff!important}[data-site-theme-root] [class~='text-[#0F172A]']{color:var(--secondary-text,#0F172A)!important}[data-site-theme-root] [class~='text-[#0F766E]'],[data-site-theme-root] [class~='text-[#0B4F4A]']{color:var(--primary-bg,#0F766E)!important}[data-site-theme-root] [class~='bg-[#0F766E]'],[data-site-theme-root] [class~='bg-[#0B4F4A]']{background-color:var(--primary-bg,#0F766E)!important}[data-site-theme-root] [class~='bg-[#E6F7F5]'],[data-site-theme-root] [class~='bg-[#CCFBF1]'],[data-site-theme-root] [class~='bg-[#99F6E4]']{background-color:color-mix(in srgb,var(--primary-bg,#0F766E) 12%,white)!important}[data-site-theme-root] [class~='text-[#F97316]'],[data-site-theme-root] [class~='text-[#FB923C]']{color:var(--secondary-bg,#F97316)!important}[data-site-theme-root] [class~='bg-[linear-gradient(180deg,#0B4F4A,#0F766E_70%,#14B8A6)]']{background-image:linear-gradient(180deg,var(--hero-bg,#0B4F4A),var(--primary-bg,#0F766E),var(--color-primary-light,#14B8A6))!important}[data-site-theme-root] [class~='bg-[linear-gradient(90deg,#0B4F4A,#0F766E_55%,#14B8A6)]']{background-image:linear-gradient(90deg,var(--header-bg,#0B4F4A),var(--primary-bg,#0F766E),var(--color-primary-light,#14B8A6))!important}[data-site-theme-root] [fill='#F97316']{fill:var(--secondary-bg,#F97316)!important}[data-site-theme-root] [class~='bg-[linear-gradient(160deg,#0B4F4A,#0F766E)]']{background-image:linear-gradient(160deg,var(--header-bg,#0B4F4A),var(--primary-bg,#0F766E))!important}";
}
import { mapThemeUploadAssetsInData, toLestowHref } from "../../../lib/fixcraftAssets";
function normalizePackMedia(value) {
  if (typeof value === "string") {
    const t = value.trim();
    if (/^assets\//i.test(t) && /\.(webp|png|jpe?g|gif|svg|avif|mp4|webm)(\?|$)/i.test(t)) return t.replace(/^assets\//i, "");
    return value;
  }
  if (Array.isArray(value)) return value.map(normalizePackMedia);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizePackMedia(v);
    return out;
  }
  return value;
}
function mergePackContent(incoming, defaults) {
  const base = { ...defaults };
  const src = incoming && typeof incoming === "object" ? incoming : {};
  for (const [k, v] of Object.entries(src)) {
    if (v == null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    base[k] = v;
  }
  return mapThemeUploadAssetsInData(normalizePackMedia(base));
}
function normalize(raw) {
  return raw && typeof raw === "object" ? { ...raw } : {};
}
const inter = { className: "font-fixcraft" };
const poppins = { className: "font-fixcraft-display" };
const figtree = { className: "font-fixcraft" };
const bebas = { className: "font-fixcraft-oswald" };

const PACK_DEFAULTS = {"eyebrow":"About FixCraft","headingPrefix":"Built on Precision and","headingHighlight":"Trust","headingSuffix":"for Every Home","description":"At FixCraft, we know a broken appliance or faulty circuit disrupts your entire day. For over a decade, our certified technicians have paired accurate diagnostics with genuine replacement parts and clean, punctual doorstep service.","secondaryDescription":"From kitchen appliances and HVAC systems to electrical panels and smart locks, we explain the issue clearly before turning a single wrench.","image":"assets/about.jpg","imageAlt":"FixCraft technician performing precision circuit board soldering repair at a workbench","experienceNumber":"14+","experienceLabel":"Years of Repair Excellence","badgeTitle":"Diagnostic Pro Lab","badgeSubtitle":"OEM parts & 90-day warranty","highlights":[{"icon":"palette","title":"Upfront Flat Diagnostics","description":"Clear written estimate approved before any repair work starts."},{"icon":"brush","title":"Clean Toolset Protocol","description":"Shoe covers, floor mats, and spotless cleanup after every visit."},{"icon":"award","title":"90-Day Work Warranty","description":"Every labor and genuine part replacement is covered for 90 days."},{"icon":"sparkles","title":"Same-Day Dispatch","description":"Rapid technician arrival windows tailored around your schedule."}],"stats":[{"label":"Repairs Completed","value":"8,400+"},{"label":"First-Visit Fix Rate","value":"96%"},{"label":"Certified Techs","value":"65+"}],"primaryButton":"Get a Free Quote","primaryButtonHref":"/#contact","secondaryButton":"Explore Services","secondaryButtonHref":"/#services"};

import type { ReactNode } from "react";
import { Fragment, useEffect, useId, useRef, useState } from "react";


// Poppins 600 + 700: all bold text on this section

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const HOVER = "[@media(hover:hover)]";

function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      {children}
    </svg>
  );
}

function PaletteIcon() {
  return (
    <IconSvg>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </IconSvg>
  );
}

function BrushIcon() {
  return (
    <IconSvg>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </IconSvg>
  );
}

function AwardIcon() {
  return (
    <IconSvg>
      <circle cx="12" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.8 13.7 7.5 21l4.5-2.3 4.5 2.3-1.3-7.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconSvg>
  );
}

function SparklesIcon() {
  return (
    <IconSvg>
      <path
        d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m18.5 15.5.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z"
        fill="currentColor"
      />
    </IconSvg>
  );
}

const ABOUT_ICONS: Record<string, () => ReactNode> = {
  palette: PaletteIcon,
  brush: BrushIcon,
  award: AwardIcon,
  sparkles: SparklesIcon,
};

function parseValue(value: unknown) {
  const text = value == null ? "" : String(value);
  const match = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/);
  if (!match) {
    return null;
  }
  const [, prefix, num, suffix] = match;
  return {
    prefix,
    suffix,
    target: parseFloat(num.replace(/,/g, "")),
    decimals: num.includes(".") ? num.split(".")[1].length : 0,
    grouping: num.includes(","),
  };
}

function CountUp({
  value,
  start,
  delay = 0,
}: {
  value: unknown;
  start: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const parsed = parseValue(value);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!node || !parsed || reduced) {
      return;
    }

    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: parsed.decimals,
      maximumFractionDigits: parsed.decimals,
      useGrouping: parsed.grouping,
    });
    const write = (n: number) => {
      node.textContent = `${parsed.prefix}${formatter.format(n)}${parsed.suffix}`;
    };

    if (!start) {
      write(0);
      return;
    }

    const duration = 1600;
    let frame = 0;
    let begin = 0;

    const tick = (time: number) => {
      if (!begin) {
        begin = time;
      }
      const t = Math.min(1, Math.max(0, (time - begin - delay) / duration));
      write(parsed.target * (1 - Math.pow(1 - t, 4)));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        write(parsed.target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(value ?? "")}
    </span>
  );
}

function Words({
  text,
  revealed,
  delay,
}: {
  text: string;
  revealed: boolean;
  delay: number;
}) {
  const words = text.split(" ").filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="-mx-[0.05em] inline-block overflow-hidden px-[0.05em] pb-[0.14em] align-bottom -mb-[0.14em]">
            <span
              className={`inline-block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                revealed ? "translate-y-0" : "translate-y-[115%]"
              }`}
              style={{
                transitionDelay: revealed ? `${delay + index * 70}ms` : "0ms",
              }}
            >
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** Splits copy into a short bold lead (first sentence) and the remainder. */
function splitLead(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/^(.+?[.!?])(\s+[\s\S]*)?$/);
  if (!match) return { lead: trimmed, rest: "" };
  return { lead: match[1], rest: (match[2] ?? "").trim() };
}

export default function FixcraftAbout1({ data }: { data?: any }) {
  ensureFixcraftTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headingId = useId();

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${revealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`,
    style: { transitionDelay: revealed ? `${delay}ms` : "0ms" },
  });

  const draw = (delay: number) => ({
    className: `origin-left transition-transform duration-[1100ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
      revealed ? "scale-x-100" : "scale-x-0"
    }`,
    style: { transitionDelay: revealed ? `${delay}ms` : "0ms" },
  });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setRevealed(true), 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      const section = sectionRef.current;
      const image = imageRef.current;
      if (!section || !image) return;

      if (reducedMotion.matches) {
        image.style.transform = "translate3d(0, 0, 0) scale(1.06)";
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const progress = Math.max(
        -1,
        Math.min(1, (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight)
      );
      image.style.transform = `translate3d(0, ${(progress * -12).toFixed(2)}px, 0) scale(1.06)`;
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const prefixCount = data.headingPrefix.split(" ").filter(Boolean).length;
  const headingStart = 200;
  const highlightDelay = headingStart + prefixCount * 70;
  const suffixDelay = highlightDelay + 90;
  const copyDelay = 520;

  const { lead, rest } = splitLead(data.description);

  const badgeBlock = reveal(700);
  const experienceBlock = reveal(820);
  const eyebrowBlock = reveal(100);
  const copyBlock = reveal(copyDelay);
  const ctaBlock = reveal(1100);
  const statsRule = draw(900);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${inter.className} relative w-full overflow-hidden bg-white py-8 antialiased`}
    >
      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-[clamp(40px,4.78vw,61px)]">
        {/* Image column */}
        <div className="relative lg:col-span-5 lg:flex">
          <div
            className={`group relative aspect-[4/4.6] w-full overflow-hidden lg:aspect-auto lg:min-h-[520px] rounded-[28px] bg-[#0F766E] shadow-[0_28px_60px_-30px_rgba(6,51,47,0.45)] transition-[clip-path] duration-[1400ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] sm:rounded-[32px] ${
              revealed ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]"
            }`}
          >
            <div
              ref={imageRef}
              className="absolute inset-0 will-change-transform"
              style={{ transform: "translate3d(0, 0, 0) scale(1.06)" }}
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={data.image}
                alt={data.imageAlt}
                className={`absolute inset-0 h-full w-full object-cover object-[84%_22%] transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.04]`}
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042522]/70 via-[#042522]/5 to-transparent"
            />

            <div
              className={`absolute top-4 left-4 flex items-center gap-3 rounded-full bg-white/92 py-2 pr-5 pl-3 backdrop-blur-sm sm:top-6 sm:left-6 ${badgeBlock.className}`}
              style={badgeBlock.style}
            >
              <div aria-hidden="true" className="flex items-center -space-x-1.5">
                <span className="h-3.5 w-3.5 rounded-full bg-[#0F766E] ring-2 ring-white" />
                <span className="h-3.5 w-3.5 rounded-full bg-[#F97316] ring-2 ring-white" />
                <span className="h-3.5 w-3.5 rounded-full bg-[#14B8A6] ring-2 ring-white" />
              </div>
              <div className="text-left">
                <p className={`${poppins.className} text-[12.5px] leading-tight font-semibold text-[#0F172A]`}>
                  {data.badgeTitle}
                </p>
                <p className="text-[11px] leading-tight text-[#475569]">
                  {data.badgeSubtitle}
                </p>
              </div>
            </div>

            <div
              className={`absolute inset-x-0 bottom-0 flex items-end gap-4 p-6 text-white sm:p-8 ${experienceBlock.className}`}
              style={experienceBlock.style}
            >
              <span
                className={`${poppins.className} text-[clamp(48px,6vw,68px)] leading-[0.9] font-bold tracking-[-0.03em] text-[#FB923C]`}
              >
                <CountUp value={data.experienceNumber} start={revealed} delay={900} />
              </span>
              <span
                className={`${poppins.className} max-w-[170px] pb-1 text-[14px] leading-[1.3] font-bold text-white`}
              >
                {data.experienceLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div className="lg:col-span-7 lg:pl-4">
          <div className={eyebrowBlock.className} style={eyebrowBlock.style}>
            <span
              className={`${poppins.className} inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#0F766E]`}
            >
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-[#F97316] opacity-50 motion-safe:animate-ping" />
                <span className="relative h-2 w-2 rounded-full bg-[#F97316]" />
              </span>
              {data.eyebrow}
            </span>
          </div>

          <h2
            id={headingId}
            className={`${poppins.className} mt-4 max-w-[640px] text-[clamp(32px,4vw,52px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0F172A]`}
          >
            <span data-editor-inline-format-key="headingPrefix">{data.headingPrefix}</span>{" "}
            <span className="relative inline-block text-[#0F766E]">
              <span data-editor-inline-format-key="headingHighlight">{data.headingHighlight}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 250 20"
                preserveAspectRatio="none"
                fill="none"
                className={`pointer-events-none absolute top-[90%] left-[2%] h-[0.16em] w-[96%] transition-[clip-path] duration-800 ${EASE} motion-reduce:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none ${
                  revealed
                    ? "[clip-path:inset(0_0_0_0)]"
                    : "[clip-path:inset(0_100%_0_0)]"
                }`}
                style={{ transitionDelay: revealed ? `${highlightDelay + 450}ms` : "0ms" }}
              >
                <path
                  d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z"
                  fill="#F97316"
                />
              </svg>
            </span>{" "}
            {" "}<span data-editor-inline-format-key="headingSuffix">{data.headingSuffix}</span>
          </h2>

          {/* Short copy: one bold lead sentence + a two-line supporting note */}
          <div
            className={`mt-6 max-w-[560px] ${copyBlock.className}`}
            style={copyBlock.style}
          >
            <p
              className={`${poppins.className} text-[17px] leading-[1.45] font-semibold text-[#0F172A] sm:text-[19px]`}
            >
              {lead}
            </p>
            {rest ? (
              <p className="mt-3 line-clamp-2 text-[14.5px] leading-[1.65] text-[#475569] sm:text-[15.5px]">
                {rest}
              </p>
            ) : null}
          </div>

          {/* Highlights: compact 2x2, bold titles only (descriptions stay for screen readers) */}
          <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {data.highlights.map((item, index) => {
              const customIconName = !ABOUT_ICONS[item.icon] ? resolveWebsiteIconName(String(item.icon || ""), "") : "";
              const Icon = ABOUT_ICONS[item.icon] ?? PaletteIcon;
              const itemReveal = reveal(copyDelay + 120 + index * 90);
              const rule = draw(copyDelay + 120 + index * 90);

              return (
                <li
                  key={item.title}
                  style={itemReveal.style}
                  className={`group relative flex items-center gap-3.5 py-4 ${REVEAL} ${
                    revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-px bg-slate-200 ${rule.className}`}
                    style={rule.style}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#0F766E] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-active:scale-x-100 ${HOVER}:group-hover:scale-x-100`}
                  />
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6F7F5] text-[#0F766E] transition-[background-color,color] duration-300 ${EASE} motion-reduce:transition-none group-active:bg-[#0F766E] group-active:text-white ${HOVER}:group-hover:bg-[#0F766E] ${HOVER}:group-hover:text-white`}
                  >
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <h3
                      className={`${poppins.className} text-[15px] leading-tight font-semibold text-[#0F172A]`}
                    >
                      {item.title}
                    </h3>
                    <p className="sr-only">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Stats: bold numbers with dividers */}
          <div className="relative mt-2 grid grid-cols-3 pt-6">
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-px bg-slate-200 ${statsRule.className}`}
              style={statsRule.style}
            />
            {(Array.isArray(data.stats) ? data.stats : []).map((stat, index) => {
              const statReveal = reveal(960 + index * 90);

              return (
                <div
                  key={stat.label}
                  className={`${statReveal.className} ${
                    index > 0 ? "border-l border-slate-200 pl-4 sm:pl-6" : ""
                  }`}
                  style={statReveal.style}
                >
                  <p
                    className={`${poppins.className} text-[clamp(28px,3.4vw,42px)] leading-none font-bold tracking-[-0.03em] text-[#0F766E]`}
                  >
                    <CountUp value={stat.value} start={revealed} delay={1000 + index * 90} />
                  </p>
                  <p
                    className={`${poppins.className} mt-2 text-[12px] leading-tight font-semibold text-[#475569] sm:text-[13px]`}
                  >
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            style={ctaBlock.style}
            className={`mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 ${ctaBlock.className}`}
          >
            <a
              href={toLestowHref(data.primaryButtonHref)}
              className={`${poppins.className} group inline-flex min-h-[48px] items-center gap-4 rounded-full bg-[#F97316] px-7 text-[15px] font-semibold text-[#0F172A] transition-[translate,background-color,box-shadow,scale] duration-300 ${EASE} motion-reduce:transition-none active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:bg-[#FB923C] ${HOVER}:hover:shadow-[0_14px_30px_rgba(249,115,22,0.4)]`}
            >
              <span>{data.primaryButton}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-[18px] shrink-0 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:translate-x-1`}
              >
                <path d="M2 9h16M11 2l7 7-7 7" />
              </svg>
            </a>

            <a
              href={toLestowHref(data.secondaryButtonHref)}
              className={`${poppins.className} group inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]`}
            >
              <span className="relative">
                {data.secondaryButton}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-[0.28] bg-[#0F766E] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-active:scale-x-100 ${HOVER}:group-hover:scale-x-100`}
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

(FixcraftAbout1 as typeof FixcraftAbout1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","secondaryDescription","image","imageAlt","experienceNumber","experienceLabel","badgeTitle","badgeSubtitle","highlights","stats","primaryButton","primaryButtonHref","secondaryButton","secondaryButtonHref"];

(FixcraftAbout1 as any).manageableFields = ["highlights","stats"];
