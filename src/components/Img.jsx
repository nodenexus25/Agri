import manifest from "../data/imageManifest.json";

/**
 * Responsive-image props for a WebP in /public/images.
 * Adds srcSet (every generated width), intrinsic width/height (prevents layout
 * shift), lazy loading and async decoding. Pass `priority` for above-the-fold
 * images such as hero banners.
 */
export function imgProps(src, { sizes = "100vw", priority = false } = {}) {
  const entry = manifest[src];
  const props = {
    src,
    decoding: "async",
    loading: priority ? "eager" : "lazy"
  };
  if (priority) props.fetchpriority = "high";
  if (!entry) return props;

  props.width = entry.w;
  props.height = entry.h;
  if (entry.widths.length > 1) {
    const base = src.replace(/\.webp$/, "");
    props.srcSet = entry.widths
      .map((w) => `${w === entry.w ? src : `${base}-${w}.webp`} ${w}w`)
      .join(", ");
    props.sizes = sizes;
  }
  return props;
}

export default function Img({ src, sizes, priority, alt = "", ...rest }) {
  return <img {...imgProps(src, { sizes, priority })} alt={alt} {...rest} />;
}
