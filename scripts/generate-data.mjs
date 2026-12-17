#!/usr/bin/env node
/**
 * Genera `src/data/pokedex.json` a partir de los CSV oficiales de PokéAPI
 * (repositorio público en GitHub). El resultado se versiona en el repositorio,
 * así la aplicación carga un único archivo estático y no depende de la API
 * en tiempo de ejecución.
 *
 * Uso: npm run generate:data
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const BASE =
  "https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv";
const OUT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../src/data/pokedex.json"
);

const LANG_ES = 7;
const LANG_EN = 9;
const MAX_ID = 1025; // Dex Nacional hasta la 9.ª generación (Paldea)

const TYPE_SLUGS = {
  1: "normal", 2: "fighting", 3: "flying", 4: "poison", 5: "ground",
  6: "rock", 7: "bug", 8: "ghost", 9: "steel", 10: "fire", 11: "water",
  12: "grass", 13: "electric", 14: "psychic", 15: "ice", 16: "dragon",
  17: "dark", 18: "fairy",
};
// Orden fijo de estadísticas: PS, Ataque, Defensa, At. Esp., Def. Esp., Velocidad
const STAT_IDS = [1, 2, 3, 4, 5, 6];

/** Parser CSV mínimo con soporte de comillas y saltos de línea internos. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i]])));
}

async function load(name) {
  const res = await fetch(`${BASE}/${name}.csv`);
  if (!res.ok) throw new Error(`No se pudo descargar ${name}.csv (${res.status})`);
  return parseCsv(await res.text());
}

const clean = (s) => s.replace(/[\n\f\r]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  console.log("Descargando CSV de PokéAPI…");
  const [pokemon, species, speciesNames, ptypes, pstats, pabilities, abilityNames, flavor] =
    await Promise.all([
      load("pokemon"), load("pokemon_species"), load("pokemon_species_names"),
      load("pokemon_types"), load("pokemon_stats"), load("pokemon_abilities"),
      load("ability_names"), load("pokemon_species_flavor_text"),
    ]);

  const names = new Map(); // `${id}:${lang}` -> {name, genus}
  for (const r of speciesNames)
    if (+r.local_language_id === LANG_ES || +r.local_language_id === LANG_EN)
      names.set(`${r.pokemon_species_id}:${r.local_language_id}`, r);

  const abilityEs = new Map();
  const abilityEn = new Map();
  for (const r of abilityNames) {
    if (+r.local_language_id === LANG_ES) abilityEs.set(r.ability_id, r.name);
    if (+r.local_language_id === LANG_EN) abilityEn.set(r.ability_id, r.name);
  }

  // Última versión de juego disponible por especie e idioma
  const flavors = new Map();
  for (const r of flavor) {
    const lang = +r.language_id;
    if (lang !== LANG_ES && lang !== LANG_EN) continue;
    const key = `${r.species_id}:${lang}`;
    const prev = flavors.get(key);
    if (!prev || +r.version_id > prev.v) flavors.set(key, { v: +r.version_id, t: r.flavor_text });
  }

  const group = (rows, key) => {
    const m = new Map();
    for (const r of rows) (m.get(r[key]) ?? m.set(r[key], []).get(r[key])).push(r);
    return m;
  };
  const typesBy = group(ptypes, "pokemon_id");
  const statsBy = group(pstats, "pokemon_id");
  const abilitiesBy = group(pabilities, "pokemon_id");
  const speciesById = new Map(species.map((s) => [+s.id, s]));

  const out = [];
  for (const p of pokemon) {
    if (p.is_default !== "1") continue;
    const id = +p.species_id;
    if (id > MAX_ID) continue;
    const sp = speciesById.get(id);
    const es = names.get(`${id}:${LANG_ES}`);
    const en = names.get(`${id}:${LANG_EN}`);
    const fl = flavors.get(`${id}:${LANG_ES}`) ?? flavors.get(`${id}:${LANG_EN}`);

    const stats = STAT_IDS.map((sid) => {
      const s = statsBy.get(p.id)?.find((x) => +x.stat_id === sid);
      return s ? +s.base_stat : 0;
    });

    const abilities = (abilitiesBy.get(p.id) ?? [])
      .sort((a, b) => +a.slot - +b.slot)
      .map((a) => ({
        name: abilityEs.get(a.ability_id) ?? abilityEn.get(a.ability_id) ?? "—",
        hidden: a.is_hidden === "1",
      }));

    out.push({
      id,
      slug: p.identifier,
      name: en?.name ?? p.identifier,
      nombre: es?.name ?? en?.name ?? p.identifier,
      genus: clean(es?.genus || en?.genus || ""),
      gen: +sp.generation_id,
      types: (typesBy.get(p.id) ?? [])
        .sort((a, b) => +a.slot - +b.slot)
        .map((t) => TYPE_SLUGS[+t.type_id]),
      stats,
      height: +p.height, // decímetros
      weight: +p.weight, // hectogramos
      abilities,
      desc: fl ? clean(fl.t) : "",
      from: sp.evolves_from_species_id ? +sp.evolves_from_species_id : null,
      chain: +sp.evolution_chain_id,
      legendary: sp.is_legendary === "1",
      mythical: sp.is_mythical === "1",
    });
  }
  out.sort((a, b) => a.id - b.id);

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(out));
  console.log(`✔ ${out.length} Pokémon escritos en ${OUT}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
