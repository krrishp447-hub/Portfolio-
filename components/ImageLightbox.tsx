"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Asset } from "@/data/projects";

/**
 * Large view of a single project asset. Escape closes, backdrop click closes.
 *
 * Focus is moved in on open and returned to the thumbnail on close, the same
 * contract CaseStudy keeps; a dialog that leaves focus behind it is a dialog a
 * keyboard cannot reach or leave.
 */
export function ImageLightbox({
  asset,
  onClose,
}: {
  asset: Asset | null;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const open = asset !== null;

  // Reached through a ref because `onClose` is a fresh closure on every parent
  // render. In the deps it would re-run the effect while the lightbox is open,
  // and the re-run would recapture `previous` as the panel we just focused,
  // losing the real thumbnail to return to.
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {asset && (
        <motion.div
          ref={panel}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={asset.alt}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-6 outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            className="meta fixed right-6 top-6 text-paper"
            aria-label="Close"
          >
            Close ✕
          </button>

          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {asset.video ? (
              <video
                src={asset.video}
                poster={asset.src}
                aria-label={asset.alt}
                controls
                autoPlay
                playsInline
                className="aspect-[9/16] h-[80vh] max-w-full bg-black object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset.src}
                alt={asset.alt}
                className="max-h-[80vh] w-auto object-contain"
              />
            )}
            {asset.caption && (
              <figcaption className="annotation mt-3 text-paper">{asset.caption}</figcaption>
            )}
          </figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
