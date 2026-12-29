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

const PACK_DEFAULTS = {"logo":"assets/logo.svg","image":"assets/logo.svg","logoImage":"assets/logo.svg","logoAlt":"FixCraft","links":[{"href":"/","name":"Home","active":true},{"href":"/#about","name":"About"},{"href":"/#services","name":"Services"},{"href":"/#gallery","name":"Gallery"},{"href":"/#testimonial","name":"Reviews"}],"button":"Book Repair","buttonHref":"/#contact"};

import type { MouseEvent } from "react";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { getActiveMenuItemStyle, type HeaderActiveMenuStyle } from "./activeMenuStyles";
function usePathname() {
  const [path, setPath] = useState("/");
  useEffect(() => {
    if (typeof window !== "undefined") setPath(window.location.pathname || "/");
  }, []);
  return path;
}



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function getActiveIndex(links: { href: string; active?: boolean }[], pathname: string | null): number {
  const exact = links.findIndex((link) => link.href === pathname);
  if (exact >= 0) return exact;
  if (pathname && pathname !== "/") return -1;
  return Math.max(links.findIndex((link) => link.active), 0);
}

/** "/gallery", "#gallery" and "/#gallery" all point to id="gallery". "/" means the top. */
function getSectionId(href: string, pathname: string | null): string | null {
  if (!href.startsWith("/") && !href.startsWith("#")) return null;
  const [path, hash] = href.split("#");
  if (hash) return path === "" || path === "/" || path === pathname ? hash : null;
  return path.slice(1);
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 19" fill="currentColor" className={className}>
      <rect x="3.5" y="0" width="2.4" height="4" rx="1" />
      <rect x="12.1" y="0" width="2.4" height="4" rx="1" />
      <path
        fillRule="evenodd"
        d="M2.5 2h13A2.5 2.5 0 0 1 18 4.5v12a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 0 16.5v-12A2.5 2.5 0 0 1 2.5 2ZM2 6.5V8h14V6.5H2Zm2 4v2h2.5v-2H4Zm3.8 0v2h2.5v-2H7.8Zm3.7 0v2H14v-2h-2.5ZM4 14v2h2.5v-2H4Zm3.8 0v2h2.5v-2H7.8Z"
      />
    </svg>
  );
}

function NavbarContent({ data, pathname }: { data: any; pathname: string | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [hoverRect, setHoverRect] = useState({ left: 0, width: 0 });
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [activeRect, setActiveRect] = useState<{ left: number; width: number } | null>(null);
  const [sectionIndex, setSectionIndex] = useState<number | null>(null);
  const menuId = useId();
  const activeIndex = sectionIndex ?? getActiveIndex(data.links, pathname);
  const scrollsAway = data.headerType === "scroll";
  const hasCustomBackground = Boolean(
    data.headerBackgroundColor || data.headerGradientColor || data.headerBackgroundType,
  );
  const headerBackground =
    data.headerBackgroundType === "gradient"
      ? `linear-gradient(90deg, ${data.headerBackgroundColor || "#0B4F4A"}, ${data.headerGradientColor || "#14B8A6"})`
      : data.headerBackgroundColor || "#0B4F4A";
  const headerTextColor = typeof data.headerTextColor === "string" ? data.headerTextColor : "";
  const hasCustomActiveMenu = Boolean(
    data.headerActiveMenuStyle ||
      data.headerActiveTextColor ||
      data.headerActiveBackgroundColor ||
      data.headerActiveKeepTextColor ||
      data.headerActiveLineGap != null ||
      data.headerActiveMenuPadding != null,
  );
  const activeMenuStyle = (itemActive: boolean) =>
    itemActive && hasCustomActiveMenu
      ? getActiveMenuItemStyle(
          data.headerActiveMenuStyle as HeaderActiveMenuStyle | undefined,
          data.headerActiveTextColor || "#ffffff",
          data.headerActiveBackgroundColor || "#0F766E",
          {
            keepTextColor: data.headerActiveKeepTextColor ?? false,
            defaultTextColor: headerTextColor || "#0F172A",
            lineGap: data.headerActiveLineGap,
            menuPadding: data.headerActiveMenuPadding,
          },
        )
      : undefined;
  const indicatorVisible = hoverIndex !== null && hoverIndex !== activeIndex;
  const bar = `block h-0.5 w-5 rounded-full bg-white transition-[translate,rotate,opacity] duration-300 ${EASE} motion-reduce:transition-none`;

  const showHover = (index: number) => {
    const element = linkRefs.current[index];
    if (!element) return;
    setHoverRect({ left: element.offsetLeft, width: element.offsetWidth });
    setHoverIndex(index);
  };

  const hideHover = () => setHoverIndex(null);

  // Scrolls to the section if it is on this page. Otherwise the link opens as usual.
  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false); if (typeof document !== "undefined") { document.body.style.overflow = ""; document.documentElement.style.overflow = ""; }
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const id = getSectionId(href, pathname);
    if (id === null) return;
    const section = id ? document.getElementById(id) : null;
    if (id ? !section : pathname !== "/") return;

    event.preventDefault();

    // Wait one frame so the mobile menu can release the scroll lock.
    window.requestAnimationFrame(() => {
      let top = 0;
      const scroller = headerRef.current?.closest("[data-template-scroll]") as HTMLElement | null;
      if (section) {
        const headerHeight = barRef.current?.offsetHeight ?? 0;
        const padding = parseFloat(getComputedStyle(section).paddingTop) || 0;
        const origin = scroller ? scroller.getBoundingClientRect().top : 0;
        const scrollY = scroller ? scroller.scrollTop : window.scrollY;
        top = section.getBoundingClientRect().top - origin + scrollY - Math.max(0, headerHeight - padding);
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.history.replaceState(null, "", id ? `#${id}` : window.location.pathname);
      (scroller || window).scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    });
  };

  const menuItem = (index: number) => ({
    className: `transition-[opacity,translate] duration-[400ms] ${EASE} motion-reduce:transition-none ${
      menuOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
    }`,
    style: { transitionDelay: menuOpen ? `${70 + index * 45}ms` : "0ms" },
  });

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // The live header is fixed over the hero. Inside the editor the page
  // scrolls in [data-template-scroll], so pin the bar to that box instead
  // of the browser viewport and let the hero start underneath it.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const scroller = header.closest("[data-template-scroll]");
    if (!scroller) return;
    const section = header.closest("[data-section-id]") as HTMLElement | null;
    if (data.headerType === "scroll") {
      header.style.position = "";
      header.style.top = "";
      header.style.left = "";
      header.style.right = "";
      header.style.width = "";
      if (section) {
        section.style.height = "";
        section.style.minHeight = "";
        section.style.overflow = "";
      }
      return;
    }
    header.style.position = "sticky";
    header.style.top = "0";
    header.style.left = "0";
    header.style.right = "0";
    header.style.width = "100%";
    if (section) {
      section.style.height = "0px";
      section.style.minHeight = "0px";
      section.style.overflow = "visible";
    }
  }, [data.headerType]);

  useEffect(() => {
    const scroller = headerRef.current?.closest("[data-template-scroll]") as HTMLElement | null;
    const update = () => {
      const scrollY = scroller ? scroller.scrollTop : window.scrollY;
      setScrolled(scrollY > 18);

      // On the home page, highlight the link for the section in view.
      let current: number | null = null;
      let currentTop = -Infinity;
      if (pathname === "/") {
        for (let index = 0; index < data.links.length; index++) {
          const id = getSectionId(data.links[index].href, pathname);
          const element = id ? document.getElementById(id) : null;
          if (!element) continue;
          const top = element.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.4 && top > currentTop) {
            current = index;
            currentTop = top;
          }
        }
      }
      setSectionIndex(current);
    };

    update();
    const target: HTMLElement | Window = scroller || window;
    target.addEventListener("scroll", update, { passive: true });
    return () => target.removeEventListener("scroll", update);
  }, [data.links, pathname]);

  // Measures the active tab so the blue highlight can slide to it.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new ResizeObserver(() => {
      const element = linkRefs.current[activeIndex];
      setActiveRect(element?.offsetWidth ? { left: element.offsetLeft, width: element.offsetWidth } : null);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeIndex]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`${inter.className} ${scrollsAway ? "relative" : "fixed inset-x-0 top-0"} z-40 font-medium antialiased [--u:calc(min(100vw,1440px)/1672)] transition-[opacity,translate] duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        mounted ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
      }`}
    >
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 -z-10 bg-[#062220]/35 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        aria-hidden="true"
        className={`absolute inset-0 shadow-[0_10px_30px_rgba(6,51,47,0.26)] transition-opacity duration-500 ${
          scrollsAway || hasCustomBackground || scrolled || menuOpen ? "opacity-100" : "opacity-0"
        } ${hasCustomBackground ? "" : "bg-[linear-gradient(90deg,#0B4F4A,#0F766E_55%,#14B8A6)]"}`}
        style={hasCustomBackground ? { background: headerBackground } : undefined}
      />

      <div ref={barRef} className="relative mx-auto flex h-19 w-full max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:block lg:h-[calc(136*var(--u))] lg:px-0">
        <a
          href={toLestowHref("/")}
          onClick={(event) => handleNavClick(event, "/")}
          className={`block w-[140px] shrink-0 origin-left transition-[scale] duration-[400ms] ${EASE} ${
            scrolled ? "scale-[0.92] hover:scale-[0.95]" : "scale-100 hover:scale-[1.03]"
          } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none lg:absolute lg:top-[calc(29.7*var(--u))] lg:left-[calc(88.7*var(--u))] lg:w-[calc(208.7*var(--u))]`}
        >
          <img
            src={data.logoImage || data.image || data.logo}
            alt={data.logoAlt}
            width={626}
            height={246}
            data-editor-media
            data-editor-media-type="image"
            data-editor-media-role="logo"
            data-editor-media-overlay="show"
            data-editor-media-src={data.logoImage || data.image || data.logo}
            className="h-auto max-h-[60px] w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Main navigation"
          className="absolute top-[calc(40*var(--u))] left-1/2 hidden h-[calc(56*var(--u))] -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,#F0FDFB,#F7FEFC_55%,#FFFFFF)] p-[calc(3*var(--u))] shadow-[inset_0_0_0_1px_#fff] lg:block"
        >
          <ul ref={listRef} className="relative flex h-full items-center" onMouseLeave={hideHover}>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 left-0 h-full rounded-full bg-[#CCFBF1] transition-[transform,width,opacity] duration-300 ${EASE} motion-reduce:transition-none ${
                indicatorVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ width: hoverRect.width, transform: `translateX(${hoverRect.left}px)` }}
            />

            {activeRect && activeIndex >= 0 && !hasCustomActiveMenu ? (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-0 h-full rounded-full bg-[#0F766E] transition-[transform,width] duration-500 ${EASE} motion-reduce:transition-none`}
                style={{ width: activeRect.width, transform: `translateX(${activeRect.left}px)` }}
              />
            ) : null}

            {data.links.map((link, index) => {
              const isActive = index === activeIndex;

              return (
                <li key={link.id || link.label || link.name || index} className="h-full">
                  <a
                    ref={(element) => {
                      linkRefs.current[index] = element;
                    }}
                    href={toLestowHref(link.href)}
                    onClick={(event) => handleNavClick(event, link.href)}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => showHover(index)}
                    onFocus={() => showHover(index)}
                    onBlur={hideHover}
                    className={`relative flex h-full items-center rounded-full px-[calc(28*var(--u))] text-[calc(15.4*var(--u))] whitespace-nowrap transition-colors duration-300 ${EASE} focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                      isActive && !hasCustomActiveMenu
                        ? `text-white ${activeRect ? "" : "bg-[#0F766E]"}`
                        : "text-[#0F172A] hover:text-[#0F766E]"
                    }`}
                    style={{
                      ...(headerTextColor && !isActive ? { color: headerTextColor } : {}),
                      ...activeMenuStyle(isActive),
                    }}
                  >
                    {link.label || link.name || "Link"}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 lg:contents">
          <a
            href={toLestowHref(data.buttonHref)}
            onClick={(event) => handleNavClick(event, data.buttonHref)}
            className={`group hidden h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-white/85 px-5 text-[13px] whitespace-nowrap text-white transition-[background-color,color,translate] duration-300 ${EASE} hover:bg-[#FB923C] hover:border-[#FB923C] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:inline-flex lg:absolute lg:top-[calc(41*var(--u))] lg:right-[calc(80*var(--u))] lg:h-[calc(55*var(--u))] lg:w-[calc(183*var(--u))] lg:gap-[calc(9*var(--u))] lg:px-0 lg:text-[calc(13.8*var(--u))]`}
          >
            <CalendarIcon
              className={`h-[15px] w-[14px] shrink-0 transition-transform duration-300 ${EASE} group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none lg:h-[calc(19*var(--u))] lg:w-[calc(18*var(--u))]`}
            />
            {data.button}
          </a>

          <button
            ref={toggleRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-white/80 bg-white/10 transition-colors duration-300 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
          >
            <span className={`${bar} ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`${bar} ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`${bar} ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className={`absolute inset-x-0 top-full origin-top px-5 pt-2 transition-[opacity,translate,scale,visibility] duration-300 ${EASE} motion-reduce:transition-none lg:hidden ${
          menuOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <div className="max-h-[calc(100dvh-100px)] overflow-y-auto rounded-2xl bg-[#F2FBF9] p-3 shadow-xl">
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {data.links.map((link, index) => {
                const item = menuItem(index);

                return (
                  <li key={link.id || link.label || link.name || index} className={item.className} style={item.style}>
                    <a
                      href={toLestowHref(link.href)}
                      aria-current={index === activeIndex ? "page" : undefined}
                      onClick={(event) => handleNavClick(event, link.href)}
                      className={`flex min-h-11 items-center rounded-full px-5 text-[15px] transition-colors duration-300 ${
                        index === activeIndex && !hasCustomActiveMenu
                          ? "bg-[#0F766E] text-white"
                          : "text-[#0F172A] hover:bg-[#E6F7F5]"
                      }`}
                      style={{
                        ...(headerTextColor && index !== activeIndex ? { color: headerTextColor } : {}),
                        ...activeMenuStyle(index === activeIndex),
                      }}
                    >
                      {link.label || link.name || "Link"}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            className={`${menuItem(data.links.length).className} sm:hidden`}
            style={menuItem(data.links.length).style}
          >
            <a
              href={toLestowHref(data.buttonHref)}
              onClick={(event) => handleNavClick(event, data.buttonHref)}
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0F766E] text-[15px] text-white"
            >
              <CalendarIcon className="h-4 w-4" />
              {data.button}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavbarLive({ data }: { data: any }) {
  return <NavbarContent data={data} pathname={usePathname()} />;
}

export default function FixcraftHeader1({ data }: { data?: any }) {
  ensureFixcraftTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  return (
    <Suspense fallback={<NavbarContent data={data} pathname={null} />}>
      <NavbarLive data={data} />
    </Suspense>
  );
}

(FixcraftHeader1 as typeof FixcraftHeader1 & { editorFields: readonly string[] }).editorFields = ["logoImage","logoAlt","links","button","buttonHref"];
