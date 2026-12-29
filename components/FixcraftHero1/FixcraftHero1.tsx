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

const PACK_DEFAULTS = {"backgroundImage":"assets/hero.jpg","backgroundAlt":"Certified FixCraft technician inspecting HVAC condenser line with precision gauges","videoPoster":"assets/hero.jpg","headingLine1":"Fast Reliable","headingLine2Prefix":"Repairs Made","headingHighlight":"Right","descriptionLine1":"Certified home, appliance, and device repair specialists.","descriptionLine2":"Same-day service, honest upfront pricing.","primaryButton":"Book a Repair","primaryButtonHref":"/#contact","videoButton":"Watch Video","videoModalTitle":"FixCraft — Fast Reliable Repairs Made Right","videoModalCloseLabel":"Close video modal","videoModalDescription":"See how our certified technicians diagnose issues accurately, use genuine parts, and back every repair with a 90-day warranty.","features":[{"icon":"shield","line1":"Certified &","line2":"Background-Checked"},{"icon":"roller","line1":"Genuine Spare","line2":"Parts Warranty"},{"icon":"clock","line1":"Same-Day","line2":"Doorstep Service"},{"icon":"home","line1":"90-Day Repair","line2":"Guarantee"}]};

import type { ReactNode } from "react";
import { useEffect, useId, useState } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="currentColor" className="h-full w-full">
      {children}
    </svg>
  );
}

function Shield() {
  return (
    <Svg>
      <path d="M24 2 43 9v14c0 11-8 19-19 23C13 42 5 34 5 23V9L24 2Z" />
      <path d="m15 23 6.500 6.500L34 17" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function Roller() {
  return (
    <Svg>
      <path d="M36.5 7.5a11 11 0 0 0-13.9 13.4L8.3 35.2a4.8 4.8 0 0 0 6.8 6.8l14.3-14.3a11 11 0 0 0 13.4-13.9l-6.3 6.3-6.6-6.6 6.6-6Z" />
    </Svg>
  );
}

function Clock() {
  return (
    <Svg>
      <g fill="none" stroke="currentColor" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="27" r="18" />
        <path d="M24 17v11l7 5M19 3h10M6 12l5-5M42 12l-5-5" />
      </g>
    </Svg>
  );
}

function Home() {
  return (
    <Svg>
      <path d="M24 3 2 23h6v19c0 1.500 1 2.500 2.500 2.500H19V31h10v13.500h8.500c1.500 0 2.500-1 2.500-2.500V23h6L38 15.700V7h-6v3.300L24 3Z" />
    </Svg>
  );
}

const FEATURE_ICONS: Record<string, () => ReactNode> = {
  shield: Shield,
  roller: Roller,
  clock: Clock,
  home: Home,
};

export default function FixcraftHero1({ data }: { data?: any }) {
  ensureFixcraftTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const [revealed, setRevealed] = useState(false);
  const headingId = useId();

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
    style: { transitionDelay: revealed ? `${delay}ms` : "0ms" },
  });

  const imageSettle = `transition-[opacity,scale] duration-[1400ms] ${EASE} motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
    revealed ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
  }`;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setRevealed(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const line1 = reveal(0);
  const line2 = reveal(120);
  const description = reveal(260);
  const buttons = reveal(380);
  const featureCard = reveal(520);

  return (
    <>
      <section
        aria-labelledby={headingId}
        className={`${inter.className} relative w-full overflow-hidden bg-[linear-gradient(180deg,#0B4F4A,#0F766E_70%,#14B8A6)] antialiased`}
      >
        <div className="absolute inset-0 hidden lg:block">
          <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
            src={data.backgroundImage}
            alt={data.backgroundAlt}
            className={`absolute inset-0 h-full w-full object-cover object-[72%_center] ${imageSettle}`}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,51,47,0.95)_0%,rgba(11,79,74,0.84)_42%,rgba(15,118,110,0.42)_74%,rgba(15,118,110,0.16)_100%)]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden [--u:calc(min(100vw,1440px)/1672)] lg:aspect-[1672/941]">

        <div className="relative px-5 pt-22 pb-6 sm:px-8 sm:pt-24 sm:pb-8 lg:static lg:p-0">
          <div className="mx-auto max-w-[640px] lg:absolute lg:inset-0 lg:max-w-none">
            {/* Heading: Poppins SemiBold (matches the FixCraft logo style) */}
            <h1
              id={headingId}
              className={`${poppins.className} font-bold text-[clamp(36px,10vw,76px)] leading-[1.05] tracking-[-0.02em] text-white lg:absolute lg:top-[calc(200*var(--u))] lg:left-[calc(99*var(--u))] lg:text-[calc(104*var(--u))] lg:leading-[calc(111*var(--u))] lg:whitespace-nowrap`}
            >
              <span className={`block ${line1.className}`} style={line1.style}>
                {data.headingLine1}
              </span>
              <span className={`block ${line2.className}`} style={line2.style}>
                {data.headingLine2Prefix}{" "}
                <span className="relative ml-[-0.03em] inline-block text-[#FB923C] italic lg:text-[calc(102*var(--u))]">
                  {data.headingHighlight}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 250 20"
                    preserveAspectRatio="none"
                    fill="currentColor"
                    className={`pointer-events-none absolute top-[88%] left-[5%] h-[0.15em] w-[91%] transition-[clip-path] delay-[800ms] duration-800 ${EASE} motion-reduce:transition-none ${
                      revealed ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"
                    }`}
                  >
                    <path d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z" />
                  </svg>
                </span>
              </span>
            </h1>

            <p
              className={`mt-4 max-w-[520px] text-[15px] leading-[1.45] font-normal text-white sm:mt-5 sm:text-[17px] lg:absolute lg:top-[calc(454*var(--u))] lg:left-[calc(102*var(--u))] lg:mt-0 lg:max-w-none lg:text-[calc(25.5*var(--u))] lg:leading-[calc(34*var(--u))] lg:whitespace-nowrap ${description.className}`}
              style={description.style}
            >
              <span className="lg:block">{data.descriptionLine1}</span> <span className="lg:block">{data.descriptionLine2}</span>
            </p>

            <div
              className={`mt-5 flex flex-wrap items-center gap-4 sm:mt-6 lg:absolute lg:top-[calc(563*var(--u))] lg:left-[calc(101*var(--u))] lg:mt-0 lg:flex-nowrap lg:gap-[calc(35*var(--u))] ${buttons.className}`}
              style={buttons.style}
            >
              <a
                href={toLestowHref(data.primaryButtonHref)}
                className={`group inline-flex h-12 items-center gap-4 rounded-full border-l-2 border-white/60 bg-[#F97316] px-6 text-[14.5px] font-medium text-[#0F172A] shadow-[0_10px_24px_rgba(6,51,47,0.2)] transition-[translate,background-color,box-shadow] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#FB923C] hover:shadow-[0_14px_30px_rgba(6,51,47,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:h-13 sm:px-7 sm:text-[15px] lg:h-[calc(71*var(--u))] lg:w-[calc(286*var(--u))] lg:gap-0 lg:pr-[calc(28*var(--u))] lg:pl-[calc(34*var(--u))] lg:text-[calc(20.4*var(--u))]`}
              >
                <span data-editor-inline-format-key="primaryButton" className="whitespace-nowrap">{data.primaryButton}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-[16px] w-[18px] shrink-0 transition-transform duration-300 ${EASE} group-hover:translate-x-1 lg:ml-auto lg:h-[calc(19*var(--u))] lg:w-[calc(21*var(--u))]`}
                >
                  <path d="M2 9h16M11 2l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="relative -mx-5 mt-2 h-[200px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_85%,transparent)] sm:mx-auto sm:h-[250px] sm:max-w-[640px] sm:[mask-composite:intersect] sm:[mask-image:linear-gradient(to_bottom,transparent,black_20%,black_85%,transparent),linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] lg:hidden">
            <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
              src={data.backgroundImage}
              alt={data.backgroundAlt}
              className={`absolute inset-0 h-full w-full object-cover object-[50%_40%] ${imageSettle}`}
            />
          </div>

          <div
            className={`relative z-10 mx-auto -mt-8 w-full max-w-[640px] rounded-[22px] bg-white/97 p-1.5 shadow-[0_20px_50px_rgba(6,51,47,0.18)] sm:-mt-10 sm:rounded-[24px] sm:p-2 lg:absolute lg:top-[calc(702*var(--u))] lg:left-[calc(326*var(--u))] lg:m-0 lg:h-[calc(114*var(--u))] lg:w-[calc(1020*var(--u))] lg:max-w-none lg:rounded-[calc(34*var(--u))] lg:p-0 ${featureCard.className}`}
            style={featureCard.style}
          >
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-slate-200/70 sm:grid-cols-4 lg:h-full lg:grid-cols-[271fr_269fr_200fr_280fr] lg:gap-0 lg:overflow-visible lg:rounded-none lg:bg-transparent">
              {data.features.map((feature, index) => {
                const customIconName = !FEATURE_ICONS[feature.icon] ? resolveWebsiteIconName(String(feature.icon || ""), "") : "";
                const Icon = FEATURE_ICONS[feature.icon] ?? FEATURE_ICONS.shield;
                const item = reveal(640 + index * 90);

                return (
                  <li
                    key={`${feature.title || feature.line1 || ""}-${feature.description || feature.line2 || ""}-${index}`}
                    className={`group flex flex-col items-center gap-2 bg-white text-center max-lg:px-2.5 max-lg:py-3 lg:relative lg:flex-row lg:gap-[calc(17*var(--u))] lg:bg-transparent lg:pl-[calc(37*var(--u))] lg:text-left lg:not-last:after:absolute lg:not-last:after:top-1/2 lg:not-last:after:right-0 lg:not-last:after:h-[calc(50*var(--u))] lg:not-last:after:w-px lg:not-last:after:-translate-y-1/2 lg:not-last:after:bg-slate-200 ${item.className}`}
                    style={item.style}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6F7F5] p-2 text-[#0F766E] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 motion-reduce:transition-none sm:h-10 sm:w-10 sm:p-2.5 lg:block lg:h-[calc(46*var(--u))] lg:w-[calc(43*var(--u))] lg:rounded-none lg:bg-transparent lg:p-0">
                      <Icon />
                    </span>
                    <span className="text-[12.5px] leading-[1.4] font-medium text-[#0F172A] sm:text-[13.5px] lg:text-[calc(14.7*var(--u))] lg:leading-[calc(23*var(--u))] lg:whitespace-nowrap">
                      <span className="block">{feature.line1}</span>
                      <span className="block">{feature.line2}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}

(FixcraftHero1 as typeof FixcraftHero1 & { editorFields: readonly string[] }).editorFields = ["backgroundImage","backgroundAlt","headingLine1","headingLine2Prefix","headingHighlight","descriptionLine1","descriptionLine2","primaryButton","primaryButtonHref","features"];
