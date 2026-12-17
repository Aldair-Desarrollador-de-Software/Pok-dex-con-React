import { useEffect, useMemo, useRef } from "react";
import { evolutionFamily } from "../lib/filters";
import { formatHeight, formatId, formatWeight, totalStats } from "../lib/format";
import { GENERATIONS, STAT_LABELS, TYPE_META } from "../lib/meta";
import type { Pokemon } from "../types";
import { PokemonImage } from "./PokemonImage";
import { StatBar } from "./StatBar";
import { TypeBadge } from "./TypeBadge";

interface Props {
  pokemon: Pokemon;
  all: readonly Pokemon[];
  favorite: boolean;
  onClose: () => void;
  onSelect: (id: number) => void;
  onToggleFavorite: (id: number) => void;
}

export function PokemonDetail({ pokemon, all, favorite, onClose, onSelect, onToggleFavorite }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const prev = all[pokemon.id - 2];
  const next = all[pokemon.id];
  const family = useMemo(() => evolutionFamily(all, pokemon), [all, pokemon]);
  const gen = GENERATIONS.find((g) => g.id === pokemon.gen);
  const accent = TYPE_META[pokemon.types[0]].color;
  const accent2 = TYPE_META[pokemon.types[1] ?? pokemon.types[0]].color;

  // Teclado: Esc cierra, flechas navegan. Bloquea el scroll del fondo.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && prev) onSelect(prev.id);
      else if (e.key === "ArrowRight" && next) onSelect(next.id);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onSelect, prev, next]);

  // Al cambiar de Pokémon: vuelve arriba y mueve el foco al diálogo.
  useEffect(() => {
    dialogRef.current?.scrollTo({ top: 0 });
    dialogRef.current?.focus();
  }, [pokemon.id]);

  const total = totalStats(pokemon);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className="detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        tabIndex={-1}
      >
        <div
          className="detail__hero"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
        >
          <div className="detail__bar">
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">
              ✕
            </button>
            <button
              type="button"
              className={`icon-btn${favorite ? " is-active" : ""}`}
              onClick={() => onToggleFavorite(pokemon.id)}
              aria-pressed={favorite}
              aria-label={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
            >
              {favorite ? "★" : "☆"}
            </button>
          </div>
          <span className="detail__id">{formatId(pokemon.id)}</span>
          <PokemonImage id={pokemon.id} alt={pokemon.nombre} size={240} eager />
        </div>

        <div className="detail__body">
          <h2 id="detail-title" className="detail__name">
            {pokemon.nombre}
          </h2>
          <p className="detail__genus">{pokemon.genus}</p>
          <div className="detail__types">
            {pokemon.types.map((t) => (
              <TypeBadge key={t} type={t} />
            ))}
            {pokemon.legendary && <span className="tag">Legendario</span>}
            {pokemon.mythical && <span className="tag">Singular</span>}
          </div>

          {pokemon.desc && <p className="detail__desc">{pokemon.desc}</p>}

          <dl className="facts">
            <div>
              <dt>Altura</dt>
              <dd>{formatHeight(pokemon.height)}</dd>
            </div>
            <div>
              <dt>Peso</dt>
              <dd>{formatWeight(pokemon.weight)}</dd>
            </div>
            <div>
              <dt>Generación</dt>
              <dd>
                {gen?.label} · {gen?.region}
              </dd>
            </div>
          </dl>

          <h3 className="section-title">Habilidades</h3>
          <ul className="abilities">
            {pokemon.abilities.map((a) => (
              <li key={a.name} className={a.hidden ? "is-hidden" : ""}>
                {a.name}
                {a.hidden && <small> (oculta)</small>}
              </li>
            ))}
          </ul>

          <h3 className="section-title">Estadísticas base</h3>
          <div className="stats">
            {STAT_LABELS.map((label, i) => (
              <StatBar key={label} label={label} value={pokemon.stats[i]} />
            ))}
            <div className="stat stat--total">
              <span className="stat__label">Total</span>
              <span className="stat__value">{total}</span>
            </div>
          </div>

          {family.flat().length > 1 && (
            <>
              <h3 className="section-title">Evolución</h3>
              <div className="evo">
                {family.map((stage, i) => (
                  <div key={i} className="evo__stage">
                    {i > 0 && <span className="evo__arrow" aria-hidden="true">→</span>}
                    <div className="evo__group">
                      {stage.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`evo__item${m.id === pokemon.id ? " is-current" : ""}`}
                          onClick={() => onSelect(m.id)}
                          aria-current={m.id === pokemon.id}
                        >
                          <PokemonImage id={m.id} alt="" size={72} />
                          <span>{m.nombre}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <nav className="detail__nav" aria-label="Navegación entre Pokémon">
          <button type="button" disabled={!prev} onClick={() => prev && onSelect(prev.id)}>
            ← {prev ? prev.nombre : ""}
          </button>
          <button type="button" disabled={!next} onClick={() => next && onSelect(next.id)}>
            {next ? next.nombre : ""} →
          </button>
        </nav>
      </div>
    </div>
  );
}
