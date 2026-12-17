import type { PokemonTypeSlug } from "../types";

export const TYPE_META: Record<PokemonTypeSlug, { label: string; color: string }> = {
  normal: { label: "Normal", color: "#a8a77a" },
  fighting: { label: "Lucha", color: "#c22e28" },
  flying: { label: "Volador", color: "#a98ff3" },
  poison: { label: "Veneno", color: "#a33ea1" },
  ground: { label: "Tierra", color: "#c9a23f" },
  rock: { label: "Roca", color: "#b6a136" },
  bug: { label: "Bicho", color: "#a6b91a" },
  ghost: { label: "Fantasma", color: "#735797" },
  steel: { label: "Acero", color: "#8e8eb0" },
  fire: { label: "Fuego", color: "#ee8130" },
  water: { label: "Agua", color: "#6390f0" },
  grass: { label: "Planta", color: "#5fb83c" },
  electric: { label: "Eléctrico", color: "#e8b80a" },
  psychic: { label: "Psíquico", color: "#f95587" },
  ice: { label: "Hielo", color: "#6cc5c5" },
  dragon: { label: "Dragón", color: "#6f35fc" },
  dark: { label: "Siniestro", color: "#705746" },
  fairy: { label: "Hada", color: "#d685ad" },
};

export const TYPE_ORDER = Object.keys(TYPE_META) as PokemonTypeSlug[];

export const GENERATIONS: { id: number; label: string; region: string }[] = [
  { id: 1, label: "I", region: "Kanto" },
  { id: 2, label: "II", region: "Johto" },
  { id: 3, label: "III", region: "Hoenn" },
  { id: 4, label: "IV", region: "Sinnoh" },
  { id: 5, label: "V", region: "Teselia" },
  { id: 6, label: "VI", region: "Kalos" },
  { id: 7, label: "VII", region: "Alola" },
  { id: 8, label: "VIII", region: "Galar" },
  { id: 9, label: "IX", region: "Paldea" },
];

export const STAT_LABELS = [
  "PS",
  "Ataque",
  "Defensa",
  "At. Esp.",
  "Def. Esp.",
  "Velocidad",
] as const;

export const PAGE_SIZE = 60;
