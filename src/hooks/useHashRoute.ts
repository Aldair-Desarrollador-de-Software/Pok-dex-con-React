import { useCallback, useEffect, useState } from "react";

const parse = (): number | null => {
  const m = window.location.hash.match(/^#\/pokemon\/(\d+)$/);
  return m ? Number(m[1]) : null;
};

/**
 * Sincroniza el Pokémon abierto con la URL (`#/pokemon/25`) para poder
 * compartir enlaces y usar los botones atrás/adelante del navegador.
 */
export function useSelectedPokemonId() {
  const [id, setId] = useState<number | null>(parse);

  useEffect(() => {
    const onChange = () => setId(parse());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const select = useCallback((next: number | null) => {
    if (next === null) {
      history.pushState("", document.title, window.location.pathname + window.location.search);
      setId(null);
    } else {
      window.location.hash = `/pokemon/${next}`;
    }
  }, []);

  return [id, select] as const;
}
