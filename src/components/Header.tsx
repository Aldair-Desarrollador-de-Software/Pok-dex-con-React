import type { Theme } from "../hooks/useTheme";

interface Props {
  query: string;
  onQuery: (q: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
  favoritesCount: number;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
}

export function Header({
  query,
  onQuery,
  theme,
  onToggleTheme,
  favoritesCount,
  onlyFavorites,
  onToggleFavorites,
}: Props) {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="brand" href="./" aria-label="Pokédex Nacional, inicio">
          <span className="pokeball" aria-hidden="true" />
          <span className="brand__text">
            Pokédex <small>Nacional</small>
          </span>
        </a>

        <div className="search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M10 4a6 6 0 1 0 3.7 10.7l4.8 4.8 1.4-1.4-4.8-4.8A6 6 0 0 0 10 4zm0 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"
              fill="currentColor"
            />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Buscar por nombre o número…"
            aria-label="Buscar Pokémon"
            autoComplete="off"
          />
        </div>

        <div className="header__actions">
          <button
            type="button"
            className={`pill${onlyFavorites ? " is-active" : ""}`}
            onClick={onToggleFavorites}
            aria-pressed={onlyFavorites}
          >
            ★ <span className="hide-sm">Favoritos</span> ({favoritesCount})
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"}
            title={theme === "dark" ? "Tema claro" : "Tema oscuro"}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </div>
    </header>
  );
}
