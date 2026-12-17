import { useCallback, useMemo, useState } from "react";
import data from "./data/pokedex.json";
import { FilterBar } from "./components/FilterBar";
import { Header } from "./components/Header";
import { PokemonDetail } from "./components/PokemonDetail";
import { PokemonGrid } from "./components/PokemonGrid";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useSelectedPokemonId } from "./hooks/useHashRoute";
import { useFavorites } from "./hooks/useLocalStorage";
import { useTheme } from "./hooks/useTheme";
import { DEFAULT_FILTERS, applyFilters, countActiveFilters, uniqueAbilities } from "./lib/filters";
import type { Filters, Pokemon } from "./types";

const ALL = data as Pokemon[];
const ABILITIES = uniqueAbilities(ALL);

export default function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedId, select] = useSelectedPokemonId();
  const { favorites, toggle } = useFavorites();
  const { theme, toggle: toggleTheme } = useTheme();

  // La búsqueda se retrasa unos ms para no filtrar en cada pulsación.
  const debouncedQuery = useDebouncedValue(filters.query, 150);
  const results = useMemo(
    () => applyFilters(ALL, { ...filters, query: debouncedQuery }, favorites),
    [filters, debouncedQuery, favorites]
  );

  const patch = useCallback((p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p })), []);
  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);
  const close = useCallback(() => select(null), [select]);

  const selected = selectedId ? ALL[selectedId - 1] : undefined;

  return (
    <>
      <Header
        query={filters.query}
        onQuery={(query) => patch({ query })}
        theme={theme}
        onToggleTheme={toggleTheme}
        favoritesCount={favorites.size}
        onlyFavorites={filters.onlyFavorites}
        onToggleFavorites={() => patch({ onlyFavorites: !filters.onlyFavorites })}
      />

      <main className="main">
        <FilterBar
          filters={filters}
          abilities={ABILITIES}
          activeCount={countActiveFilters(filters)}
          onChange={patch}
          onReset={reset}
        />

        <p className="count" aria-live="polite">
          {results.length === ALL.length
            ? `${ALL.length} Pokémon`
            : `${results.length} de ${ALL.length} Pokémon`}
        </p>

        <PokemonGrid
          pokemons={results}
          favorites={favorites}
          onOpen={select}
          onToggleFavorite={toggle}
          onReset={reset}
        />
      </main>

      <footer className="footer">
        Datos de <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a>. Proyecto sin
        afiliación oficial; Pokémon y sus imágenes pertenecen a sus respectivos titulares.
      </footer>

      {selected && (
        <PokemonDetail
          pokemon={selected}
          all={ALL}
          favorite={favorites.has(selected.id)}
          onClose={close}
          onSelect={select}
          onToggleFavorite={toggle}
        />
      )}
    </>
  );
}
