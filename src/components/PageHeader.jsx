import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { imgProps } from "./Img";

export default function PageHeader({
  eyebrow,
  title,
  lead,
  breadcrumb,
  backgroundImage,
  heightClass = "min-h-[60svh] md:min-h-[64vh] lg:min-h-[70vh]",
  tone = "cane",
  // focal point used when the banner is cropped on narrow/portrait screens
  objectPosition = "center"
}) {
  const toneBg =
    tone === "cane"
      ? "from-cane-green-dark/90 via-cane-green/75 to-cane-green-dark/60"
      : tone === "harvest"
      ? "from-earth-brown/92 via-harvest-gold-dark/70 to-earth-brown/72"
      : "from-neutral-dark/88 via-neutral-dark/65 to-neutral-dark/50";

  const imageSrc =
    backgroundImage && Array.isArray(backgroundImage)
      ? backgroundImage[0]
      : backgroundImage;

  return (
    <section className={`relative ${heightClass} flex items-end overflow-hidden`}>
      {imageSrc && (
        <img
          {...imgProps(imageSrc, { priority: true })}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-b ${toneBg} mix-blend-multiply`}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-neutral-dark/40 via-transparent to-transparent"
      />
      {/* on narrow screens the copy covers most of the (often bright) photo — darken for legibility */}
      <div aria-hidden className="absolute inset-0 bg-neutral-dark/45 sm:bg-neutral-dark/25 md:hidden" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12 sm:pb-14 md:pb-20 pt-28 sm:pt-36 md:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {breadcrumb && (
            <Link
              to={breadcrumb.to}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm text-neutral-light/75 hover:text-white mb-5 transition-colors"
            >
              <ArrowLeft size={14} />
              {breadcrumb.label}
            </Link>
          )}

          {eyebrow && (
            <p className="inline-flex items-center gap-2 text-[11px] md:text-xs font-semibold uppercase tracking-[0.22em] text-harvest-gold mb-5">
              <span className="h-px w-7 bg-harvest-gold/80" />
              {eyebrow}
            </p>
          )}

          <h1 className="font-display text-[2rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-neutral-light sm:leading-[1.05] tracking-tight break-words">
            {title}
          </h1>

          {lead && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-5 sm:mt-6 text-[15px] sm:text-lg md:text-xl text-neutral-light/85 leading-relaxed max-w-2xl"
            >
              {lead}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function CarouselPageHeader({
  eyebrow,
  title,
  lead,
  breadcrumb,
  slides,
  interval = 3500,
  heightClass = "min-h-[100svh]",
  tone = "cane"
}) {
  const [index, setIndex] = useState(0);
  const toneBg =
    tone === "cane"
      ? "from-cane-green-dark/90 via-cane-green/75 to-cane-green-dark/60"
      : tone === "harvest"
      ? "from-earth-brown/92 via-harvest-gold-dark/70 to-earth-brown/72"
      : "from-neutral-dark/88 via-neutral-dark/65 to-neutral-dark/50";

  useEffect(() => {
    if (!slides || slides.length < 2) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(t);
  }, [slides, interval]);

  return (
    <section className={`relative ${heightClass} flex items-end overflow-hidden`}>
      <AnimatePresence mode="wait">
        {slides?.map(
          (src, i) =>
            i === index && (
              <motion.img
                key={i}
                {...imgProps(src, { priority: i === 0 })}
                alt=""
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )
        )}
      </AnimatePresence>

      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-b ${toneBg} mix-blend-multiply`}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-neutral-dark/70 via-transparent to-transparent"
      />

      {slides && slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === index
                  ? "w-7 h-2 bg-harvest-gold"
                  : "w-2 h-2 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20 sm:pb-24 md:pb-32 pt-32 sm:pt-48 md:pt-56 z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {breadcrumb && (
            <Link
              to={breadcrumb.to}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm text-neutral-light/75 hover:text-white mb-5 transition-colors"
            >
              <ArrowLeft size={14} />
              {breadcrumb.label}
            </Link>
          )}

          {eyebrow}

          <h1 className="font-display text-[2rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-neutral-light sm:leading-[1.05] tracking-tight break-words">
            {title}
          </h1>

          {lead}
        </motion.div>
      </div>
    </section>
  );
}
