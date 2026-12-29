/** FixCraft pack media helper. Resolves local assets under assets/ in both standalone preview and Lestow uploads. */

const LOCAL_THEMES =
  typeof process !== "undefined" && process.env?.NEXT_PUBLIC_THEME_ASSET_BASE
    ? process.env.NEXT_PUBLIC_THEME_ASSET_BASE
    : "http://localhost:4000/uploads/themes";

const FIXCRAFT_THEME_KEY = "fixcraft-repair-20261229000000";

function resolveKey(): string {
  if (typeof window !== "undefined") {
    const w = window as Window & { __LESTOW_THEME_ASSET_KEY__?: string };
    if (w.__LESTOW_THEME_ASSET_KEY__?.trim()) return w.__LESTOW_THEME_ASSET_KEY__.trim();
    try {
      const pathKey = window.location.pathname.match(/\/theme\/([a-z0-9]+(?:-[a-z0-9]+)*)/i);
      if (pathKey?.[1] && /fixcraft|repair/i.test(pathKey[1])) return pathKey[1];
      const q = new URLSearchParams(window.location.search).get("templateId");
      if (q && /fixcraft|repair/i.test(q)) return q.trim();
    } catch {
      /* ignore */
    }
  }
  return FIXCRAFT_THEME_KEY;
}

export function fixcraftAsset(path: string | undefined | null) {
  const raw = String(path || "").trim();
  if (!raw) return "";
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "").replace(/^assets\//i, "");
  if (typeof window !== "undefined") {
    const w = window as Window & { __LESTOW_LOCAL_ASSET_BASE__?: string };
    if (w.__LESTOW_LOCAL_ASSET_BASE__) {
      return `${w.__LESTOW_LOCAL_ASSET_BASE__.replace(/\/+$/, "")}/${cleaned
        .split("/")
        .map(encodeURIComponent)
        .join("/")}`;
    }
  }
  return `${LOCAL_THEMES}/${resolveKey()}/assets/${cleaned.split("/").map(encodeURIComponent).join("/")}`;
}

export function mapThemeUploadAssetsInData<T>(data: T): T {
  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      const t = value.trim();
      if (!t || /^(data:|blob:|#|mailto:|tel:)/i.test(t)) return value;
      if (/^https?:/i.test(t)) return t;
      if (/\.(webp|png|jpe?g|gif|svg|mp4|webm|avif)(\?|$)/i.test(t)) return fixcraftAsset(t);
      return value;
    }
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = walk(v);
      return out;
    }
    return value;
  };
  return walk(data) as T;
}

export function toLestowHref(url?: string | null) {
  const raw = String(url ?? "").trim();
  if (!raw || raw === "#" || raw === "/") return "#home";
  if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
  const hash = raw.indexOf("#");
  if (hash >= 0) {
    const id = raw.slice(hash + 1);
    return id ? `#${id}` : "#home";
  }
  const slug = raw.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!slug || slug === "home") return "#home";
  return `#${slug}`;
}
