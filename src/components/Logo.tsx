import { publicImageUrl } from "@/lib/supabase";

type Variant = "ivory" | "black" | "white" | "fishbone-black" | "fishbone-white";

const FILES: Record<Variant, string> = {
  ivory: "/images/brand/logo-ivory.png",
  black: "/images/brand/logo-black.png",
  white: "/images/brand/logo-white.png",
  "fishbone-black": "/images/brand/fishbone-black.png",
  "fishbone-white": "/images/brand/fishbone-white.png",
};

/**
 * Original OMEGA 3 CABO logo (extracted from the restaurant's own photograph).
 * `storagePath`, when provided, takes precedence (admin-uploaded logo override);
 * local bundled assets are the fallback.
 */
export default function Logo({
  variant = "ivory",
  className = "",
  storagePath,
  alt = "Omega 3 Cabo",
}: {
  variant?: Variant;
  className?: string;
  storagePath?: string | null;
  alt?: string;
}) {
  const storageUrl = storagePath ? publicImageUrl(storagePath) : null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={storageUrl ?? FILES[variant]}
      alt={alt}
      className={className}
      draggable={false}
      onError={(e) => {
        const el = e.currentTarget;
        if (el.src !== window.location.origin + FILES[variant]) el.src = FILES[variant];
      }}
    />
  );
}
