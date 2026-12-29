'use client';
import { WebsiteIcon, resolveWebsiteIconName } from "../../../lib/websiteIcons";
import { getSocialPlatformIcon, isSocialPlatformId } from "../../../lib/socialPlatforms";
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

const PACK_DEFAULTS = {"logo":"assets/logo.svg","image":"assets/logo.svg","logoImage":"assets/logo.svg","logoAlt":"FixCraft","logoHref":"/","tagline":"Fast Reliable Repairs Made Right","description":"Certified home, appliance, electrical, plumbing, and device repairing services backed by a 90-day warranty.","cta":{"headingPrefix":"Ready to Get Your","headingHighlight":"Repairs","headingSuffix":"Done Right?","description":"Schedule a same-day diagnostic visit and approve your flat estimate upfront.","primaryButton":"Get a Free Quote","primaryButtonHref":"/contact","secondaryButton":"Book a Repair","secondaryButtonHref":"/book-a-service"},"columns":[{"title":"Quick Links","links":[{"href":"/","name":"Home"},{"href":"/#services","name":"Services"},{"href":"/#gallery","name":"Gallery"},{"href":"/#testimonial","name":"Reviews"},{"href":"/#about","name":"About"},{"href":"/#contact","name":"Contact"}]},{"title":"Repair Services","links":[{"href":"/#services","name":"Appliance Repair"},{"href":"/#services","name":"AC & HVAC Repair"},{"href":"/#services","name":"Electrical & Wiring"},{"href":"/#services","name":"Plumbing & Leak Fix"},{"href":"/#services","name":"Electronics & Devices"},{"href":"/#services","name":"Hardware & Smart Locks"}]}],"contactTitle":"Get in Touch","contact":[{"href":"tel:+18005550199","icon":"phone","label":"Call dispatch","value":"+1 (800) 555-0199"},{"href":"mailto:support@fixcraft.example","icon":"mail","label":"Email us","value":"support@fixcraft.example"},{"icon":"pin","label":"Service hub","value":"410 Foundry Avenue, Unit 12"},{"icon":"clock","label":"Working hours","value":"Mon – Sun, 7:00 AM – 9:00 PM"}],"socialTitle":"Follow us","social":[{"href":"https://www.instagram.com","icon":"instagram","name":"Instagram"},{"href":"https://www.facebook.com","icon":"facebook","name":"Facebook"},{"href":"https://www.pinterest.com","icon":"pinterest","name":"Pinterest"},{"href":"https://www.youtube.com","icon":"youtube","name":"YouTube"}],"bottomBar":{"links":[{"href":"","name":""},{"href":"","name":""}],"copyright":"© 2026 FixCraft. All rights reserved.","poweredBy":{"href":"https://lestow.com","name":"Lestow","prefix":"Powered by"},"backToTopLabel":"Back to top"}};

import type { MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const HOVER = "[@media(hover:hover)]";

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
    >
      {children}
    </svg>
  );
}

function PhoneIcon() {
  return (
    <LineIcon>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </LineIcon>
  );
}

function MailIcon() {
  return (
    <LineIcon>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </LineIcon>
  );
}

function PinIcon() {
  return (
    <LineIcon>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </LineIcon>
  );
}

function ClockIcon() {
  return (
    <LineIcon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </LineIcon>
  );
}

function InstagramIcon() {
  return (
    <LineIcon>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </LineIcon>
  );
}

function FacebookIcon() {
  return (
    <LineIcon>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </LineIcon>
  );
}

function YoutubeIcon() {
  return (
    <LineIcon>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </LineIcon>
  );
}

function PinterestIcon() {
  return (
    <LineIcon>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 20l4-9" />
      <path d="M10.7 14c.4 1.2 1.4 2 2.8 2 2.4 0 4-2.1 4-4.7C17.5 8.5 15.2 6.5 12 6.5c-3.5 0-5.5 2.4-5.5 5 0 1.3.6 2.5 1.5 3" />
    </LineIcon>
  );
}

const CONTACT_ICONS: Record<string, () => ReactNode> = {
  phone: PhoneIcon,
  mail: MailIcon,
  pin: PinIcon,
  clock: ClockIcon,
};

const SOCIAL_ICONS: Record<string, () => ReactNode> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  pinterest: PinterestIcon,
};

const COLUMN_SPANS = ["lg:col-span-2", "lg:col-span-3"];

/** "/gallery", "#gallery" and "/#gallery" all point to id="gallery". "/" means the top. */
function getSectionId(href: string, pathname: string): string | null {
  if (!href.startsWith("/") && !href.startsWith("#")) return null;
  const [path, hash] = href.split("#");
  if (hash) return path === "" || path === "/" || path === pathname ? hash : null;
  return path.slice(1);
}

// Scrolls to the section if it is on this page. Otherwise the link opens as usual.
function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const { pathname } = window.location;
  const id = getSectionId(href, pathname);
  if (id === null) return;
  const section = id ? document.getElementById(id) : null;
  if (id ? !section : pathname !== "/") return;

  event.preventDefault();

  let top = 0;
  if (section) {
    // Leave room for the fixed header.
    const headerHeight = document.querySelector<HTMLElement>("header")?.offsetHeight ?? 0;
    const padding = parseFloat(getComputedStyle(section).paddingTop) || 0;
    top = section.getBoundingClientRect().top + window.scrollY - Math.max(0, headerHeight - padding);
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.history.replaceState(null, "", id ? `#${id}` : pathname);
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export default function FixcraftFooter1({ data }: { data?: any }) {
  ensureFixcraftTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const [revealed, setRevealed] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${revealed ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`,
    style: { transitionDelay: revealed ? `${delay}ms` : "0ms" },
  });

  useEffect(() => {
    const node = footerRef.current;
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
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const hasCustomBackground = Boolean(
    data.footerBackgroundColor || data.footerGradientColor || data.footerBackgroundType,
  );
  const footerBackground = hasCustomBackground
    ? data.footerBackgroundType === "gradient"
      ? `linear-gradient(180deg, ${data.footerBackgroundColor || "#0F766E"} 0%, ${data.footerGradientColor || "#06332F"} 100%)`
      : data.footerBackgroundColor || "#0F766E"
    : "linear-gradient(180deg, var(--primary-bg, #0F766E) 0%, color-mix(in srgb, var(--primary-bg, #0F766E) 70%, #06332F) 52%, var(--blue-bg, #06332F) 100%)";
  const footerTextColor = data.footerTextColor || "var(--primary-text, #ffffff)";

  const brandBlock = reveal(250);
  const contactBlock = reveal(400 + data.columns.length * 150);
  const bottomBlock = reveal(400 + (data.columns.length + 1) * 150);

  return (
    // Outer wrapper adds the left/right/bottom spacing so the footer floats as a box
    <footer
      ref={footerRef}
      aria-label="Footer"
      className={`${inter.className} relative w-full overflow-clip px-3 pt-3 antialiased sm:px-5 sm:pt-5 lg:px-8 lg:pt-8`}
    >
      {/* The box */}
      <div
        className={`${REVEAL} ${revealed ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"} relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-t-[28px] text-white shadow-[0_30px_70px_-30px_rgba(6,51,47,0.55)] ring-1 ring-white/10 sm:rounded-t-[40px]`}
        style={{ background: footerBackground, color: footerTextColor }}
      >
        <div
          aria-hidden="true"
          className="fc-drift-a pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#14B8A6]/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="fc-drift-b pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#F97316]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1280px] px-6 py-8 sm:px-10 lg:px-[clamp(40px,5vw,72px)]">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 min-[360px]:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div
              style={brandBlock.style}
              className={`min-[360px]:col-span-2 lg:col-span-4 ${brandBlock.className}`}
            >
              <a
                href={toLestowHref(data.logoHref)}
                onClick={(event) => handleSectionClick(event, data.logoHref)}
                aria-label={data.logoAlt}
                className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <img
                  src={data.logoImage || data.image || data.logo}
                  alt={data.logoAlt}
                  width={160}
                  height={48}
                  data-editor-media
                  data-editor-media-type="image"
                  data-editor-media-role="logo"
                  data-editor-media-overlay="show"
                  data-editor-media-src={data.logoImage || data.image || data.logo}
                  className="h-16 w-auto object-contain"
                />
              </a>

              <p className={`${poppins.className} mt-5 text-[19px] leading-[1.3] text-white`}>
                {data.tagline}
              </p>
              <p className="mt-3 max-w-[340px] text-balance text-[15px] leading-[1.65] text-white/80">
                {data.description}
              </p>

              <p className="mt-7 text-[13px] font-medium text-white/70">{data.socialTitle}</p>
              <ul className="mt-3 flex flex-wrap items-center gap-3">
                {data.social.map((item) => {
                  const rawSocial = String(item.icon || item.platform || "").trim().toLowerCase();
                  const SocialBrandIcon = !SOCIAL_ICONS[item.icon] && isSocialPlatformId(rawSocial) ? getSocialPlatformIcon(rawSocial) : null;
                  const Icon = SOCIAL_ICONS[item.icon] ?? InstagramIcon;

                  return (
                    <li key={item.name}>
                      <a
                        href={toLestowHref(item.href)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-[translate,scale,background-color,color] duration-300 ${EASE} motion-reduce:transition-none active:scale-95 active:bg-[#F97316] active:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:bg-[#F97316] ${HOVER}:hover:text-[#0F172A]`}
                      >
                        <Icon />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {data.columns.map((column, index) => {
              const columnReveal = reveal(400 + index * 150);

              return (
                <nav
                  key={column.title}
                  aria-label={column.title}
                  style={columnReveal.style}
                  className={`group/col ${COLUMN_SPANS[index] ?? "lg:col-span-2"} ${columnReveal.className}`}
                >
                  <h3 className={`${poppins.className} text-[16px] text-white`}>
                    {column.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`mt-2.5 block h-[2px] w-6 bg-[#F97316] transition-[width] duration-500 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover/col:w-10`}
                  />
                  <ul className="mt-4">
                    {column.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={toLestowHref(link.href)}
                          onClick={(event) => handleSectionClick(event, link.href)}
                          className="group/link inline-flex min-h-[44px] items-center text-[15px] text-white/80 transition-colors duration-300 focus-visible:text-white focus-visible:outline-none lg:min-h-[36px]"
                        >
                          <span
                            className={`relative transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover/link:translate-x-1`}
                          >
                            <span className={`${HOVER}:group-hover/link:text-white`}>{link.name}</span>
                            <span
                              aria-hidden="true"
                              className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#F97316] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-focus-visible/link:scale-x-100 group-active/link:scale-x-100 ${HOVER}:group-hover/link:scale-x-100`}
                            />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })}

            <div
              style={contactBlock.style}
              className={`min-[360px]:col-span-2 lg:col-span-3 ${contactBlock.className}`}
            >
              <h3 className={`${poppins.className} text-[16px] text-white`}>
                {data.contactTitle}
              </h3>
              <span aria-hidden="true" className="mt-2.5 block h-[2px] w-6 bg-[#F97316]" />

              <ul className="mt-5 space-y-4">
                {data.contact.map((item) => {
                  const customContactIcon = !CONTACT_ICONS[item.icon] ? resolveWebsiteIconName(String(item.icon || ""), "") : "";
                  const Icon = CONTACT_ICONS[item.icon] ?? PinIcon;
                  const body = (
                    <>
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-[background-color,color,scale] duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover/item:scale-105 ${HOVER}:group-hover/item:bg-[#F97316] ${HOVER}:group-hover/item:text-[#0F172A] group-active/item:bg-[#F97316] group-active/item:text-[#0F172A]`}
                      >
                        <Icon />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12.5px] text-white/60">{item.label}</span>
                        <span className="mt-0.5 block text-[15px] leading-[1.4] text-white/95">
                          {item.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={toLestowHref(item.href)}
                          className="group/item flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="group/item flex items-center gap-3.5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div
            style={bottomBlock.style}
            className={`mt-14 flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between ${bottomBlock.className}`}
          >
            <p className="text-[13.5px] text-white/70">
              {String(data.bottomBar?.copyright || "")
                .replace(/\s*[|•]?\s*powered by\s+lestow\.?/i, "")
                .trim()}{" "}
              Powered by{" "}
              <a
                href="https://lestow.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium text-white/90 underline decoration-white/35 underline-offset-4 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${HOVER}:hover:text-[#F97316] ${HOVER}:hover:decoration-[#F97316]`}
              >
                Lestow
              </a>
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {data.bottomBar.links
                .filter((link) => Boolean(link.name && link.href))
                .map((link) => (
                  <a
                    key={link.name}
                    href={toLestowHref(link.href)}
                    className={`inline-flex min-h-[44px] items-center text-[13.5px] text-white/70 transition-colors duration-300 focus-visible:text-white focus-visible:outline-none ${HOVER}:hover:text-white`}
                  >
                    {link.name}
                  </a>
                ))}

              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex cursor-pointer items-center gap-3 text-[13.5px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className={`transition-colors duration-300 ${HOVER}:group-hover:text-[#FB923C]`}>
                  {data.bottomBar.backToTopLabel}
                </span>
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-[0_8px_22px_rgba(6,51,47,0.28)] transition-[translate,scale] duration-300 ${EASE} motion-reduce:transition-none group-active:scale-95 ${HOVER}:group-hover:-translate-y-0.5`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M12 19V5M5 12l7-7 7 7" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          html { scroll-behavior: smooth; }
        }
        @keyframes fc-drift-a {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(40px, 26px, 0); }
        }
        @keyframes fc-drift-b {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-36px, -22px, 0); }
        }
        .fc-drift-a { animation: fc-drift-a 22s ease-in-out infinite; }
        .fc-drift-b { animation: fc-drift-b 26s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .fc-drift-a, .fc-drift-b { animation: none; }
        }
      `}</style>
    </footer>
  );
}

(FixcraftFooter1 as typeof FixcraftFooter1 & { editorFields: readonly string[] }).editorFields = ["logoImage","logoAlt","logoHref","tagline","description","cta","columns","contactTitle","contact","socialTitle","social"];

(FixcraftFooter1 as any).manageableFields = ["social","contact","columns"];
