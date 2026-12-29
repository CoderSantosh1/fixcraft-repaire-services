'use client';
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

const PACK_DEFAULTS = {"eyebrow":"Client Reviews","headingPrefix":"Five-Star Service,","headingHighlight":"Happy","headingSuffix":"Homes","description":"Homeowners and business owners share how fast diagnostics, honest pricing, and spotless cleanup kept their spaces running smoothly.","rating":{"label":"Average client rating","outOf":5,"score":4.9,"basedOn":"Based on 2,400+ verified repairs","starsLabel":"out of 5 stars"},"breakdown":[{"stars":5,"percent":93},{"stars":4,"percent":5},{"stars":3,"percent":1},{"stars":2,"percent":1},{"stars":1,"percent":0}],"nextLabel":"Next review","prevLabel":"Previous review","autoplayMs":6500,"ctaHeading":"Need a repair handled quickly and properly?","highlights":[{"label":"Repeat & referral clients","value":"95%"},{"label":"Arrived on schedule","value":"99%"}],"selectLabel":"Show review from","sliderLabel":"Client reviews","primaryButton":"Get a Free Quote","ctaDescription":"Schedule a same-day visit and approve your flat estimate before work begins.","secondaryButton":"View Our Gallery","primaryButtonHref":"/contact","secondaryButtonHref":"/gallery","items":[{"id":"fixcraft-review-1","date":"November 2026","name":"Rohan Deshmukh","role":"Homeowner, Oakridge","quote":"Our front-load washer stopped spinning right before the weekend. The FixCraft tech arrived in two hours, replaced the worn belt, and left the laundry room spotless.","rating":5,"service":"Appliance Repair"},{"id":"fixcraft-review-2","date":"October 2026","name":"Emily Carter","role":"Homeowner, Harbor View","quote":"Our AC died during a heatwave. FixCraft diagnosed a bad capacitor, refilled the coolant, and had the whole house cool again before dinner with zero surprise fees.","rating":5,"service":"AC & HVAC Repair"},{"id":"fixcraft-review-3","date":"September 2026","name":"Vikram Mehta","role":"Cafe Manager, Downtown","quote":"They traced a tripping breaker that two other contractors missed. Neat wiring, labeled panel, and they worked outside peak service hours so we stayed open.","rating":5,"service":"Electrical & Wiring"},{"id":"fixcraft-review-4","date":"August 2026","name":"Hannah Kim","role":"Homeowner, Maple Lane","quote":"Fixed a stubborn under-sink leak and replaced our kitchen faucet in under an hour. Everything was pressure-tested and explained clearly.","rating":5,"service":"Plumbing & Leak Fix"},{"id":"fixcraft-review-5","date":"July 2026","name":"Omar Farooq","role":"Freelance Designer, Crestview","quote":"Thought my laptop motherboard was dead for good. Their micro-lab replaced a shorted chip the same afternoon and saved every single project file.","rating":5,"service":"Electronics & Devices"},{"id":"fixcraft-review-6","date":"June 2026","name":"Claire Bennett","role":"Studio Owner, Market Square","quote":"Installed two smart deadbolts and aligned our stubborn entry door cleanly. Friendly crew, punctual, and exact to the estimate quoted.","rating":4,"service":"Hardware & Smart Locks"}]};

import type { KeyboardEvent, PointerEvent } from "react";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const GAP = 24;
const SLIDE_MS = 700;
const SWIPE_THRESHOLD = 50;

function StarIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.500 14.900 8.600l6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8L12 2.500Z" />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d={direction === "left" ? "M12.500 4 6.500 10l6 6" : "m7.500 4 6 6-6 6"} />
    </svg>
  );
}

function Stars({ value, label, size = "h-4 w-4" }: { value: number; label: string; size?: string }) {
  return (
    <span role="img" aria-label={`${value} ${label}`} className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((index) => (
        <StarIcon key={index} className={`${size} ${index < Math.round(value) ? "text-[#F97316]" : "text-slate-200"}`} />
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

function useVisibleCount() {
  return useSyncExternalStore(subscribeResize, getVisibleCount, () => 3);
}

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setValue(target));
      return () => window.cancelAnimationFrame(frame);
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [target, run, duration]);

  return value;
}

function ReviewCard({ item, starsLabel }: { item: any; starsLabel: string }) {
  return (
    <article
      className={`group relative flex w-full flex-col overflow-hidden rounded-[28px] border border-[#CCFBF1] bg-white p-7 transition-[translate,border-color,box-shadow] duration-500 ${EASE} hover:-translate-y-1 hover:border-[#99F6E4] hover:shadow-[0_20px_44px_rgba(6,51,47,0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0 left-8 h-1 w-10 rounded-b-full bg-[#F97316] transition-[width] duration-500 ${EASE} group-hover:w-20 motion-reduce:transition-none`}
      />

      <Stars value={item.rating} label={starsLabel} />

      <blockquote className="mt-5 flex-1 text-[16px] leading-[1.65] text-[#0F172A]/85">{item.quote}</blockquote>

      <footer className="mt-7 flex items-center gap-3.5 border-t border-slate-100 pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E6F7F5] text-[14px] font-medium text-[#0F766E] transition-[background-color,color] duration-300 group-hover:bg-[#0F766E] group-hover:text-white motion-reduce:transition-none">
          {initials(item.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-medium text-[#0F172A]">{item.name}</span>
          <span className="block truncate text-[13.5px] text-slate-500">
            {item.role} · {item.service}
          </span>
        </span>
      </footer>
    </article>
  );
}

export default function FixcraftReviews1({ data }: { data?: any }) {
  ensureFixcraftTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const sectionRef = useRef<HTMLElement>(null);
  const startXRef = useRef(0);
  const total = data.items.length;
  const visible = useVisibleCount();
  const [inView, setInView] = useState(false);
  const [index, setIndex] = useState(total);
  const [animate, setAnimate] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const headingId = useId();
  const score = useCountUp(data.rating.score, inView);

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
    style: { transitionDelay: inView ? `${delay}ms` : "0ms" },
  });

  const go = useCallback((delta: number) => {
    setAnimate(true);
    setIndex((current) => current + delta);
  }, []);

  const jumpTo = useCallback(
    (target: number) => {
      setAnimate(true);
      setIndex(total + target);
    },
    [total],
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (index >= total && index < total * 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => {
        setAnimate(false);
        setIndex((current) => (((current % total) + total) % total) + total);
      },
      reduced ? 0 : SLIDE_MS,
    );

    return () => window.clearTimeout(timer);
  }, [index, total]);

  useEffect(() => {
    if (animate) return;

    let second = 0;
    const first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => setAnimate(true));
    });

    return () => {
      window.cancelAnimationFrame(first);
      window.cancelAnimationFrame(second);
    };
  }, [animate]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    startXRef.current = event.clientX;
    setDragging(true);
    setDragX(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragX(event.clientX - startXRef.current);
  };

  const handlePointerEnd = () => {
    if (!dragging) return;
    const distance = dragX;
    setDragging(false);
    setDragX(0);
    if (Math.abs(distance) > SWIPE_THRESHOLD) go(distance < 0 ? 1 : -1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  };

  const cardWidth = `((100% - ${(visible - 1) * GAP}px) / ${visible})`;
  const trackStyle = {
    gap: `${GAP}px`,
    transform: `translateX(calc(${-index} * (${cardWidth} + ${GAP}px) + ${dragX}px))`,
  };
  const extended = [...data.items, ...data.items, ...data.items];
  const activeDot = index % total;

  const heading = reveal(0);
  const summary = reveal(140);
  const carousel = reveal(240);

  return (
    <section
      id="testimonial"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${inter.className} relative w-full overflow-hidden bg-[#F2FBF9] py-8 antialiased`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className={`max-w-[680px] ${heading.className}`} style={heading.style}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F7F5] px-4 py-2 text-[14px] font-medium text-[#0F766E]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F97316]" />
              {data.eyebrow}
            </span>
            <h2
              id={headingId}
              className={`${poppins.className} mt-5 text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] text-[#0F172A]`}
            >
              <span data-editor-inline-format-key="headingPrefix">{data.headingPrefix}</span>{" "}
              <span className="relative inline-block text-[#0F766E] italic">
                {data.headingHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 250 20"
                  preserveAspectRatio="none"
                  fill="currentColor"
                  className={`pointer-events-none absolute top-[88%] left-[3%] h-[0.15em] w-[94%] text-[#FB923C] transition-[clip-path] delay-[700ms] duration-800 ${EASE} motion-reduce:transition-none ${
                    inView ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"
                  }`}
                >
                  <path d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z" />
                </svg>
              </span>{" "}
              <span data-editor-inline-format-key="headingSuffix">{data.headingSuffix}</span>
            </h2>
            <p className="mt-5 max-w-[540px] text-[16px] leading-[1.6] text-slate-600 sm:text-[17px]">{data.description}</p>
          </div>

          <div className={`flex items-center gap-5 ${summary.className}`} style={summary.style}>
            <span className={`${poppins.className} text-[clamp(56px,7vw,76px)] leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums`}>
              {score.toFixed(1)}
            </span>
            <span className="flex flex-col gap-2 border-l border-[#99F6E4] pl-5">
              <Stars value={data.rating.score} label={data.rating.starsLabel} size="h-5 w-5" />
              <span className="text-[14px] leading-[1.4] text-slate-600">{data.rating.basedOn}</span>
            </span>
          </div>
        </div>

        <div className={`mt-12 ${carousel.className}`} style={carousel.style}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={data.sliderLabel}
            onKeyDown={handleKeyDown}
            className="-mx-2 -my-6 overflow-hidden px-2 py-6"
          >
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              style={trackStyle}
              className={`flex touch-pan-y select-none will-change-transform ${
                dragging ? "cursor-grabbing transition-none" : `cursor-grab transition-transform duration-700 ${EASE}`
              } ${animate ? "" : "transition-none!"} motion-reduce:transition-none`}
            >
              {extended.map((item, position) => (
                <div
                  key={`${item.id}-${position}`}
                  aria-hidden={Math.floor(position / total) !== 1}
                  style={{ width: `calc${cardWidth}` }}
                  className="flex flex-none"
                >
                  <ReviewCard item={item} starsLabel={data.rating.starsLabel} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              {data.items.map((item, position) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${data.selectLabel} ${item.name}`}
                  aria-current={position === activeDot}
                  onClick={() => jumpTo(position)}
                  className="flex h-6 cursor-pointer items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  <span
                    className={`block h-2 rounded-full transition-[width,background-color] duration-500 ${EASE} motion-reduce:transition-none ${
                      position === activeDot ? "w-7 bg-[#0F766E]" : "w-2 bg-[#99F6E4]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={data.prevLabel}
                onClick={() => go(-1)}
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#99F6E4] bg-white text-[#0F766E] transition-[translate,background-color,color] duration-300 ${EASE} hover:-translate-x-0.5 hover:bg-[#0F766E] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] motion-reduce:transition-none`}
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                aria-label={data.nextLabel}
                onClick={() => go(1)}
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#99F6E4] bg-white text-[#0F766E] transition-[translate,background-color,color] duration-300 ${EASE} hover:translate-x-0.5 hover:bg-[#0F766E] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] motion-reduce:transition-none`}
              >
                <Chevron direction="right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

(FixcraftReviews1 as typeof FixcraftReviews1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","rating","items"];

(FixcraftReviews1 as any).manageableFields = ["items"];
