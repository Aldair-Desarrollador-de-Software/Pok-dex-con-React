import { memo } from "react";
import { formatId } from "../lib/format";
import { TYPE_META } from "../lib/meta";
import type { Pokemon } from "../types";
import { PokemonImage } from "./PokemonImage";
import { TypeBadge } from "./TypeBadge";

interface Props {
  pokemon: Pokemon;
  favorite: boolean;
  onOpen: (id: number) => void;
  onToggleFavorite: (id: number) => void;
}

export const PokemonCard = memo(function PokemonCard({
  pokemon,
  favorite,
  onOpen,
  onToggleFavorite,
}: Props) {
  const accent = TYPE_META[pokemon.types[0]].color;

  return (
    <li className="card" style={{ ["--accent" as string]: accent }}>
      <button
        type="button"
        className="card__main"
        onClick={() => onOpen(pokemon.id)}
        aria-label={`Ver detalle de ${pokemon.nombre}, ${formatId(pokemon.id)}`}
      >
        <span className="card__id">{formatId(pokemon.id)}</span>
        <div className="card__art">
          <PokemonImage id={pokemon.id} alt="" size={140} />
        </div>
        <h3 className="card__name">{pokemon.nombre}</h3>
        <span className="card__types">
          {pokemon.types.map((t) => (
            <TypeBadge key={t} type={t} />
          ))}
        </span>
      </button>
      <button
        type="button"
        className={`fav${favorite ? " is-active" : ""}`}
        onClick={() => onToggleFavorite(pokemon.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Quitar a ${pokemon.nombre} de favoritos` : `Añadir a ${pokemon.nombre} a favoritos`}
      >
        {favorite ? "★" : "☆"}
      </button>
    </li>
  );
});
