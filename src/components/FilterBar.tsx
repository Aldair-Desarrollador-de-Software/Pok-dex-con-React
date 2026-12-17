import { GENERATIONS, TYPE_META, TYPE_ORDER } from "../lib/meta";
import type { Filters, SortKey } from "../types";

interface Props {
  filters: Filters;
  abilities: string[];
  activeCount: number;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

export function FilterBar({ filters, abilities, activeCount, onChange, onReset }: Props) {
  return (
    <section className="filters" aria-label="Filtros">
      <div className="chips" role="group" aria-label="Filtrar por tipo">
        <button
          type="button"
          className={`chip${filters.type === "all" ? " is-active" : ""}`}
          onClick={() => onChange({ type: "all" })}
          aria-pressed={filters.type === "all"}
        >
          Todos
        </button>
        {TYPE_ORDER.map((t) => (
          <button
            key={t}
            type="button"
            className={`chip chip--type${filters.type === t ? " is-active" : ""}`}
            style={{ ["--chip" as string]: TYPE_META[t].color }}
            onClick={() => onChange({ type: filters.type === t ? "all" : t })}
            aria-pressed={filters.type === t}
          >
            {TYPE_META[t].label}
          </button>
        ))}
      </div>

      <div className="filters__row">
        <label className="field">
          <span>Generación</span>
          <select
            value={filters.generation}
            onChange={(e) => onChange({ generation: Number(e.target.value) })}
          >
            <option value={0}>Todas</option>
            {GENERATIONS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label} · {g.region}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Habilidad</span>
          <select value={filters.ability} onChange={(e) => onChange({ ability: e.target.value })}>
            <option value="">Todas</option>
            {abilities.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Ordenar por</span>
          <select
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortKey })}
          >
            <option value="id">Número</option>
            <option value="name">Nombre (A-Z)</option>
            <option value="total">Total de estadísticas</option>
          </select>
        </label>

        <button type="button" className="pill pill--ghost" onClick={onReset} disabled={activeCount === 0}>
          Limpiar filtros{activeCount > 0 ? ` (${activeCount})` : ""}
        </button>
      </div>
    </section>
  );
}
