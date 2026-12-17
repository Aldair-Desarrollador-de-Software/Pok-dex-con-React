export type PokemonTypeSlug =
  | "normal" | "fighting" | "flying" | "poison" | "ground" | "rock"
  | "bug" | "ghost" | "steel" | "fire" | "water" | "grass" | "electric"
  | "psychic" | "ice" | "dragon" | "dark" | "fairy";

export interface Ability {
  name: string;
  hidden: boolean;
}

export interface Pokemon {
  id: number;
  slug: string;
  /** Nombre en inglés (el que usa la API) */
  name: string;
  /** Nombre en español */
  nombre: string;
  genus: string;
  gen: number;
  types: PokemonTypeSlug[];
  /** PS, Ataque, Defensa, At. Esp., Def. Esp., Velocidad */
  stats: [number, number, number, number, number, number];
  /** decímetros */
  height: number;
  /** hectogramos */
  weight: number;
  abilities: Ability[];
  desc: string;
  from: number | null;
  chain: number;
  legendary: boolean;
  mythical: boolean;
}

export type SortKey = "id" | "name" | "total";

export interface Filters {
  query: string;
  type: PokemonTypeSlug | "all";
  generation: number | 0;
  ability: string;
  onlyFavorites: boolean;
  sort: SortKey;
}
