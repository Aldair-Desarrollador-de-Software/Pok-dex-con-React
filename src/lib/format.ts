import type { Pokemon } from "../types";

const ART = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

export const artworkUrl = (id: number) => `${ART}/other/official-artwork/${id}.png`;
export const spriteUrl = (id: number) => `${ART}/${id}.png`;

export const formatId = (id: number) => `#${String(id).padStart(4, "0")}`;

/** 1 dm → "0,7 m" */
export const formatHeight = (dm: number) =>
  `${(dm / 10).toLocaleString("es", { minimumFractionDigits: 1 })} m`;

/** 1 hg → "6,9 kg" */
export const formatWeight = (hg: number) =>
  `${(hg / 10).toLocaleString("es", { minimumFractionDigits: 1 })} kg`;

export const totalStats = (p: Pokemon) => p.stats.reduce((a, b) => a + b, 0);

/** Minúsculas y sin acentos, para búsquedas tolerantes ("pikachu", "Eléctrico"). */
export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
