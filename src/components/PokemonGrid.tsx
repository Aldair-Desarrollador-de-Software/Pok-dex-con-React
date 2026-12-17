import { useEffect, useRef, useState } from "react";
import { PAGE_SIZE } from "../lib/meta";
import type { Pokemon } from "../types";
import { PokemonCard } from "./PokemonCard";

interface Props {
  pokemons: readonly Pokemon[];
  favorites: ReadonlySet<number>;
  onOpen: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onReset: () => void;
}

/** Cuadrícula con render progresivo: añade más tarjetas al acercarse al final. */
export function PokemonGrid({ pokemons, favorites, onOpen, onToggleFavorite, onReset }: Props) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const sentinel = useRef<HTMLDivElement>(null);

  // Al cambiar el resultado (filtros distintos) se vuelve al primer bloque.
  useEffect(() => setVisible(PAGE_SIZE), [pokemons]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || visible >= pokemons.length) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible((v) => v + PAGE_SIZE),
      { rootMargin: "600px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, pokemons.length]);

  if (pokemons.length === 0) {
    return (
      <div className="empty" role="status">
        <div className="pokeball pokeball--big" aria-hidden="true" />
        <h2>Ningún Pokémon coincide</h2>
        <p>Prueba con otra búsqueda o quita algún filtro.</p>
        <button type="button" className="pill is-active" onClick={onReset}>
          Limpiar filtros
        </button>
      </div>
    );
  }

  return (
    <>
      <ul className="grid">
        {pokemons.slice(0, visible).map((p) => (
          <PokemonCard
            key={p.id}
            pokemon={p}
            favorite={favorites.has(p.id)}
            onOpen={onOpen}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </ul>
      {visible < pokemons.length && (
        <div ref={sentinel} className="more">
          <button type="button" className="pill" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Mostrar más ({pokemons.length - visible} restantes)
          </button>
        </div>
      )}
    </>
  );
}
