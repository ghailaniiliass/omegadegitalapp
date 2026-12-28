"use client";

import { useEffect, useState } from "react";
import { publicImageUrl } from "@/lib/supabase";

/**
 * Product/category image with graceful fallbacks:
 * 1) Supabase Storage public URL (once the image is uploaded to the bucket)
 * 2) bundled local asset under /images/products/<slug>.jpg
 * 3) elegant fishbone placeholder
 */
export default function MenuImage({
  path,
  slug,
  alt = "",
  className = "",
}: {
  path?: string | null;
  slug?: string;
  alt?: string;
  className?: string;
}) {
  const storageSrc = publicImageUrl(path);
  const base = path?.split("/").pop();
  const localSrc = slug
    ? `/images/products/${slug}.jpg`
    : base && base.startsWith("seed/")
      ? `/images/products/${base}`
      : base
        ? `/images/products/${base}`
        : null;

  const [src, setSrc] = useState<string | null>(storageSrc);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setSrc(storageSrc);
    setFailed(false);
    setLoaded(false);
  }, [storageSrc]);

  if (!path || failed || !src) {
    return (
      <div className={`flex items-center justify-center bg-forest ${className}`} aria-label={alt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/fishbone-white.png" alt="" className="h-1/2 w-1/2 object-contain opacity-70" draggable={false} />
      </div>
    );
  }

  return (
    <div className={`img-shimmer overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (localSrc && src !== localSrc) {
            setSrc(localSrc);
          } else {
            setFailed(true);
          }
        }}
        className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
