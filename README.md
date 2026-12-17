# Pokédex Nacional

**[Ver demo en vivo](https://aldair-desarrollador-de-software.github.io/Pok-dex-con-React/)**

Pokédex con los **1025 Pokémon** (Kanto → Paldea) hecha con React, TypeScript y Vite. Todo en español, con búsqueda, filtros, detalle con estadísticas y cadenas de evolución, favoritos y tema claro/oscuro.

Proyecto original de [Aldair-Desarrollador-de-Software](https://github.com/Aldair-Desarrollador-de-Software), rediseñado y reestructurado.

## Características

- 1025 Pokémon con nombre, categoría, descripción, tipos, altura, peso y habilidades en español.
- Búsqueda tolerante a acentos, por nombre o número (`pika`, `#25`, `0025`).
- Filtros combinables: tipo, generación y habilidad; orden por número, nombre o total de estadísticas.
- Detalle en modal: estadísticas base con barras, habilidades (incluye ocultas), cadena de evolución navegable y flechas ← → para recorrer la Pokédex.
- Enlaces compartibles (`#/pokemon/25`) y soporte de los botones atrás/adelante del navegador.
- Favoritos y tema guardados en `localStorage`.
- Render progresivo (carga más tarjetas al hacer scroll) e imágenes con carga diferida.
- Diseño responsive, accesible (roles ARIA, foco visible, teclado) y con `prefers-reduced-motion`.

## Tecnologías

React 19 · TypeScript · Vite · Vitest · GitHub Actions

Los datos viven en `src/data/pokedex.json`, generado desde los [CSV oficiales de PokéAPI](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv). La app no hace peticiones a la API: carga rápido y funciona aunque PokéAPI no esté disponible. Solo las ilustraciones se cargan desde el repositorio [PokeAPI/sprites](https://github.com/PokeAPI/sprites).

## Uso local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Comprueba tipos y genera `dist/` |
| `npm run preview` | Sirve la compilación localmente |
| `npm test` | Pruebas unitarias (Vitest) |
| `npm run typecheck` | Solo comprobación de tipos |
| `npm run generate:data` | Regenera `src/data/pokedex.json` desde PokéAPI |

## Despliegue en GitHub Pages

1. Sube el proyecto a un repositorio de GitHub (rama `main`).
2. En **Settings → Pages**, elige **Source: GitHub Actions**.
3. Cada `push` a `main` ejecuta `.github/workflows/deploy.yml`: instala, comprueba tipos, corre las pruebas, compila y publica.

La app usa rutas relativas (`base: "./"`), así que funciona en `https://usuario.github.io/repositorio/` sin configurar nada más. Este repositorio se publica en <https://aldair-desarrollador-de-software.github.io/Pok-dex-con-React/>.

## Estructura

```text
├── .github/workflows/deploy.yml   # CI/CD a GitHub Pages
├── scripts/generate-data.mjs      # Generador del dataset
├── src/
│   ├── components/                # Header, FilterBar, PokemonGrid, PokemonCard, PokemonDetail…
│   ├── hooks/                     # Favoritos, tema, ruta por hash, debounce
│   ├── lib/                       # Filtros, formato y metadatos (tipos, generaciones)
│   ├── data/pokedex.json          # 1025 Pokémon
│   ├── styles/global.css
│   ├── App.tsx · main.tsx · types.ts
└── index.html · vite.config.ts · tsconfig.json
```

## Aviso legal

Proyecto sin afiliación oficial. Pokémon y sus nombres e imágenes pertenecen a sus respectivos titulares. Datos de [PokéAPI](https://pokeapi.co/).
