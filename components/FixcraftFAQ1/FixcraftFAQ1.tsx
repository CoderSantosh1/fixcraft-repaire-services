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

const PACK_DEFAULTS = {"eyebrow":"Common Questions","headingPrefix":"Answers Before You","headingHighlight":"Book","headingSuffix":"a Visit","description":"Everything homeowners and business owners ask before scheduling a technician, from diagnostics and parts warranty to turnaround times and pricing.","supportTitle":"Still have a question?","supportDescription":"Tell us what needs fixing and a FixCraft coordinator will reply promptly with clear answers.","supportButton":"Talk to Our Team","supportButtonHref":"/#contact","items":[{"id":"fixcraft-faq-same-day","question":"How quickly can a technician arrive?","answer":"For most appliance, plumbing, electrical, and AC issues, we offer same-day or next-morning arrival windows. You receive a live confirmation text with your technician's name and arrival time."},{"id":"fixcraft-faq-pricing","question":"How does your pricing and estimate work?","answer":"After a quick on-site diagnostic, your technician shares an itemized flat-rate quote covering labor and any required parts. We never start repair work without your clear approval—no hidden charges."},{"id":"fixcraft-faq-warranty","question":"Do repairs come with a warranty?","answer":"Yes. Every repair is backed by our 90-day workmanship and genuine parts warranty. If the same issue returns within the warranty window, we come back and make it right at no extra cost."},{"id":"fixcraft-faq-parts","question":"Do you use genuine replacement parts?","answer":"Always. Our service vans carry high-quality OEM and manufacturer-approved replacement parts for major brands, allowing us to finish 96% of repairs on the very first visit."},{"id":"fixcraft-faq-safety","question":"Are your technicians licensed and verified?","answer":"Every FixCraft technician is background-checked, insured, and certified in their trade. They arrive in uniform, wear shoe covers, and clean the work area before wrapping up."},{"id":"fixcraft-faq-brands","question":"Which appliance and device brands do you service?","answer":"We service all major home appliance, HVAC, electrical, and electronics brands including LG, Samsung, Whirlpool, Bosch, Daikin, Carrier, Apple, Dell, and more."},{"id":"fixcraft-faq-commercial","question":"Do you handle office and commercial maintenance?","answer":"Absolutely. We support offices, cafes, clinics, and retail spaces with scheduled preventive maintenance as well as evening and weekend emergency repairs."}]};

import { useEffect, useId, useRef, useState } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={`h-5 w-5 transition-transform duration-500 ${EASE} motion-reduce:transition-none ${open ? "rotate-45" : "rotate-0"}`}
    >
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

export default function FixcraftFAQ1({ data }: { data?: any }) {
  ensureFixcraftTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [openId, setOpenId] = useState<string | null>(data.items?.[0]?.id || "faq-0");
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
    style: { transitionDelay: inView ? `${delay}ms` : "0ms" },
  });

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

  const heading = reveal(0);
  const support = reveal(220);

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${inter.className} relative w-full overflow-hidden bg-[linear-gradient(160deg,#0B4F4A,#0F766E)] py-8 antialiased`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <div className="min-w-0">
            <div className={heading.className} style={heading.style}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[14px] font-medium text-white">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F97316]" />
                {data.eyebrow}
              </span>
              <h2
                id={headingId}
                className={`${poppins.className} mt-5 text-[clamp(32px,5vw,52px)] leading-[1.1] tracking-[-0.02em] text-white`}
              >
                <span data-editor-inline-format-key="headingPrefix">{data.headingPrefix}</span>{" "}
                <span className="relative inline-block text-[#FB923C] italic">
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
              <p className="mt-5 max-w-[460px] text-[16px] leading-[1.6] text-white/85 sm:text-[17px]">{data.description}</p>
            </div>

            <div
              className={`relative mt-10 hidden overflow-hidden rounded-[28px] bg-white p-8 text-[#0F172A] shadow-[0_24px_60px_rgba(6,51,47,0.28)] lg:block ${support.className}`}
              style={support.style}
            >
              <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#0F766E]/5" />
              <div aria-hidden="true" className="absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-[#F97316]/20" />
              <div className="relative">
                <h3 className={`${poppins.className} text-[24px] leading-[1.25]`}>{data.supportTitle}</h3>
                <p className="mt-3 max-w-[340px] text-[15px] leading-[1.6] text-slate-600">{data.supportDescription}</p>
                <a
                  href={toLestowHref(data.supportButtonHref)}
                  className={`group mt-6 inline-flex h-14 items-center gap-5 rounded-full bg-[#F97316] px-7 text-[15px] font-medium text-[#0F172A] shadow-[0_10px_24px_rgba(6,51,47,0.2)] transition-[translate,background-color,box-shadow] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#FB923C] hover:shadow-[0_14px_30px_rgba(6,51,47,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] motion-reduce:transition-none`}
                >
                  <span className="whitespace-nowrap">{data.supportButton}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-[16px] w-[18px] shrink-0 transition-transform duration-300 ${EASE} group-hover:translate-x-1`}
                  >
                    <path d="M2 9h16M11 2l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <ul className="flex min-w-0 flex-col gap-4">
            {data.items.map((item, index) => {
              const itemId = item.id || `faq-${index}`;
              const open = openId === itemId;
              const row = reveal(160 + index * 80);
              const buttonId = `${baseId}-${itemId}-button`;
              const panelId = `${baseId}-${itemId}-panel`;

              return (
                <li key={itemId} className={row.className} style={row.style}>
                  <div
                    className={`rounded-[24px] border-2 bg-white transition-[border-color,box-shadow] duration-500 ${EASE} motion-reduce:transition-none ${
                      open
                        ? "border-[#F97316] shadow-[0_20px_44px_rgba(6,51,47,0.28)]"
                        : "border-transparent hover:border-[#F97316]/70"
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenId(open ? null : itemId)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-5 rounded-[24px] px-6 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0F766E] sm:px-7 sm:py-6"
                      >
                        <span className="text-[17px] leading-[1.45] font-medium text-[#0F172A] sm:text-[18px]">{item.question}</span>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[background-color,color] duration-300 motion-reduce:transition-none ${
                            open ? "bg-[#0F766E] text-white" : "bg-[#E6F7F5] text-[#0F766E] group-hover:bg-[#CCFBF1]"
                          }`}
                        >
                          <PlusIcon open={open} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`px-6 pb-6 text-[16px] leading-[1.7] text-slate-600 transition-[opacity,translate] duration-500 ${EASE} motion-reduce:transition-none sm:px-7 sm:pb-7 ${
                            open ? "translate-y-0 opacity-100 delay-100" : "-translate-y-1 opacity-0"
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div
            className={`relative overflow-hidden rounded-[28px] bg-white p-7 text-[#0F172A] shadow-[0_24px_60px_rgba(6,51,47,0.28)] sm:p-8 lg:hidden ${support.className}`}
            style={support.style}
          >
            <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#0F766E]/5" />
            <div className="relative">
              <h3 className={`${poppins.className} text-[22px] leading-[1.25] sm:text-[24px]`}>{data.supportTitle}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-slate-600">{data.supportDescription}</p>
              <a
                href={toLestowHref(data.supportButtonHref)}
                className={`mt-6 inline-flex h-14 items-center rounded-full bg-[#F97316] px-7 text-[15px] font-medium text-[#0F172A] shadow-[0_10px_24px_rgba(6,51,47,0.2)] transition-[translate,background-color] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] motion-reduce:transition-none`}
              >
                {data.supportButton}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

(FixcraftFAQ1 as typeof FixcraftFAQ1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","items","supportTitle","supportDescription","supportButton","supportButtonHref"];

(FixcraftFAQ1 as any).manageableFields = ["items"];
