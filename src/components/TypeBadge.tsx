import { TYPE_META } from "../lib/meta";
import type { PokemonTypeSlug } from "../types";

export function TypeBadge({ type }: { type: PokemonTypeSlug }) {
  const { label, color } = TYPE_META[type];
  return (
    <span className="badge" style={{ backgroundColor: color }}>
      {label}
    </span>
  );
}
