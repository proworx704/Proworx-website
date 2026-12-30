import content from "@/data/siteContent.json";

type PhotoEntry = { url: string; focalY?: number };

/** Photo slots chosen for the site. Edit src/data/siteContent.json. */
const PHOTOS = content.photos as Record<string, PhotoEntry | undefined>;

/** URL for a photo slot, or the fallback when no photo is set. */
export function usePhotoUrl(slot: string, fallback: string): string {
  return PHOTOS[slot]?.url || fallback;
}

/** Vertical focal point (0-100) for a photo slot, when one is set. */
export function usePhotoFocalY(slot: string): number | undefined {
  return PHOTOS[slot]?.focalY;
}

/**
 * Build a WebP srcSet string for responsive images.
 * Given "/images/foo.jpg" returns "/images/foo-640w.webp 640w, /images/foo-960w.webp 960w, /images/foo-1200w.webp 1200w"
 * Returns null if the src is a CMS upload URL or non-JPG/PNG.
 */
function buildWebPSrcSet(src: string): string | null {
  // Only local static JPG/PNG images have pre-generated WebP variants
  if (!src.startsWith("/images/")) return null;
  const lastDot = src.lastIndexOf(".");
  if (lastDot === -1) return null;
  const ext = src.slice(lastDot + 1).toLowerCase();
  if (ext !== "jpg" && ext !== "jpeg" && ext !== "png") return null;
  // Skip logos and og-cover — these don't have responsive variants
  if (src.includes("logo-") || src.includes("og-cover")) return null;
  const base = src.slice(0, lastDot);
  return `${base}-640w.webp 640w, ${base}-960w.webp 960w, ${base}-1200w.webp 1200w`;
}

/**
 * Drop-in replacement for <img> that reads from CMS photo slots.
 * Serves responsive WebP with JPG fallback for local images.
 * Applies focal-point cropping via object-position when the image uses object-cover.
 * Includes default width/height (1200×800) to prevent CLS layout shift.
 *
 * Priority: DB focalY > prop focalY > 50% (center)
 *
 * Usage: <CmsImg slot="homepage-hero" fallback="/images/escalade-front.jpg" alt="..." focalY={25} />
 */
export function CmsImg({
  slot,
  fallback,
  loading = "lazy",
  fetchPriority,
  focalY: focalYProp,
  sizes,
  style,
  width = 1200,
  height = 800,
  ...props
}: {
  slot: string;
  fallback: string;
  focalY?: number;
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "sizes">) {
  const cmsUrl = usePhotoUrl(slot, fallback);
  const dbFocalY = usePhotoFocalY(slot);
  const focalY = dbFocalY ?? focalYProp ?? 50;
  // For eager-loaded images (hero/LCP), use the static fallback immediately
  // so the browser can render from the preloaded asset without waiting for Convex.
  // CMS overrides still work for lazy images (all other slots).
  const url = loading === "eager" ? fallback : cmsUrl;
  const webpSrcSet = buildWebPSrcSet(url);
  const imgStyle = { objectPosition: `center ${focalY}%`, ...style };
  const imgSizes = sizes || "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

  if (webpSrcSet) {
    return (
      <picture>
        <source type="image/webp" srcSet={webpSrcSet} sizes={imgSizes} />
        <img
          src={url}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={loading === "eager" ? "sync" : "async"}
          style={imgStyle}
          {...props}
        />
      </picture>
    );
  }

  return (
    <img
      src={url}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={loading === "eager" ? "sync" : "async"}
      style={imgStyle}
      {...props}
    />
  );
}
