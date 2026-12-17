import type { Filters, Pokemon } from "../types";
import { normalize, totalStats } from "./format";

export const DEFAULT_FILTERS: Filters = {
  query: "",
  type: "all",
  generation: 0,
  ability: "",
  onlyFavorites: false,
  sort: "id",
};

export function countActiveFilters(f: Filters): number {
  return (
    (f.query.trim() ? 1 : 0) +
    (f.type !== "all" ? 1 : 0) +
    (f.generation !== 0 ? 1 : 0) +
    (f.ability ? 1 : 0) +
    (f.onlyFavorites ? 1 : 0)
  );
}

/** Aplica búsqueda, filtros y orden. No modifica el arreglo original. */
export function applyFilters(
  list: readonly Pokemon[],
  f: Filters,
  favorites: ReadonlySet<number>
): Pokemon[] {
  const q = normalize(f.query).replace(/^#/, "");

  const result = list.filter((p) => {
    if (q) {
      const matches =
        normalize(p.nombre).includes(q) ||
        normalize(p.name).includes(q) ||
        String(p.id) === q.replace(/^0+/, "") ||
        String(p.id).padStart(4, "0").startsWith(q);
      if (!matches) return false;
    }
    if (f.type !== "all" && !p.types.includes(f.type)) return false;
    if (f.generation !== 0 && p.gen !== f.generation) return false;
    if (f.ability && !p.abilities.some((a) => a.name === f.ability)) return false;
    if (f.onlyFavorites && !favorites.has(p.id)) return false;
    return true;
  });

  if (f.sort === "name") result.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  else if (f.sort === "total") result.sort((a, b) => totalStats(b) - totalStats(a) || a.id - b.id);
  else result.sort((a, b) => a.id - b.id);

  return result;
}

/** Devuelve la lista de habilidades únicas (en español) ordenadas alfabéticamente. */
export function uniqueAbilities(list: readonly Pokemon[]): string[] {
  const set = new Set<string>();
  for (const p of list) for (const a of p.abilities) set.add(a.name);
  return [...set].sort((a, b) => a.localeCompare(b, "es"));
}

/** Familia evolutiva completa (misma cadena), ordenada por etapa. */
export function evolutionFamily(list: readonly Pokemon[], p: Pokemon): Pokemon[][] {
  const members = list.filter((x) => x.chain === p.chain);
  const stageOf = (x: Pokemon): number => {
    let stage = 0;
    let cur: Pokemon | undefined = x;
    while (cur?.from) {
      stage++;
      cur = members.find((m) => m.id === cur!.from);
    }
    return stage;
  };
  const stages: Pokemon[][] = [];
  for (const m of members) (stages[stageOf(m)] ??= []).push(m);
  return stages.filter(Boolean).map((s) => s.sort((a, b) => a.id - b.id));
}
