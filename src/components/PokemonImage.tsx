import { useState } from "react";
import { artworkUrl, spriteUrl } from "../lib/format";

interface Props {
  id: number;
  alt: string;
  size: number;
  eager?: boolean;
}

/** Ilustración oficial con carga diferida y sprite pixelado como respaldo. */
export function PokemonImage({ id, alt, size, eager }: Props) {
  const [src, setSrc] = useState(artworkUrl(id));
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      className={`poke-img${loaded ? " is-loaded" : ""}`}
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        const fallback = spriteUrl(id);
        if (src !== fallback) setSrc(fallback);
        else setLoaded(true);
      }}
    />
  );
}
