import { useCallback, useEffect, useMemo, useState } from "react";

/** Estado persistido en localStorage, tolerante a fallos (modo privado, cuota…). */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* almacenamiento no disponible: se ignora */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export function useFavorites() {
  const [ids, setIds] = useLocalStorage<number[]>("pokedex:favorites", []);
  const toggle = useCallback(
    (id: number) =>
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds]
  );
  const favorites = useMemo(() => new Set(ids), [ids]);
  return { favorites, toggle } as const;
}
