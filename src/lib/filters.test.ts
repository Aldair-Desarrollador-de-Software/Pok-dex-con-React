import { describe, expect, it } from "vitest";
import data from "../data/pokedex.json";
import type { Pokemon } from "../types";
import { DEFAULT_FILTERS, applyFilters, countActiveFilters, evolutionFamily, uniqueAbilities } from "./filters";

const all = data as Pokemon[];
const none = new Set<number>();

describe("dataset", () => {
  it("contiene los 1025 Pokémon de la Dex Nacional sin huecos", () => {
    expect(all).toHaveLength(1025);
    all.forEach((p, i) => expect(p.id).toBe(i + 1));
  });

  it("todos tienen tipos, estadísticas y habilidades", () => {
    for (const p of all) {
      expect(p.types.length).toBeGreaterThan(0);
      expect(p.stats.every((s) => s > 0)).toBe(true);
      expect(p.abilities.length).toBeGreaterThan(0);
    }
  });
});

describe("applyFilters", () => {
  it("busca sin distinguir acentos ni mayúsculas", () => {
    const r = applyFilters(all, { ...DEFAULT_FILTERS, query: "PIKACHU" }, none);
    expect(r.map((p) => p.id)).toContain(25);
  });

  it("busca por número, con o sin #", () => {
    expect(applyFilters(all, { ...DEFAULT_FILTERS, query: "#0025" }, none)[0].id).toBe(25);
    expect(applyFilters(all, { ...DEFAULT_FILTERS, query: "25" }, none).map((p) => p.id)).toContain(25);
  });

  it("filtra por tipo y generación", () => {
    const r = applyFilters(all, { ...DEFAULT_FILTERS, type: "fire", generation: 1 }, none);
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => p.types.includes("fire") && p.gen === 1)).toBe(true);
  });

  it("filtra por favoritos", () => {
    const r = applyFilters(all, { ...DEFAULT_FILTERS, onlyFavorites: true }, new Set([1, 4]));
    expect(r.map((p) => p.id)).toEqual([1, 4]);
  });

  it("ordena por total de estadísticas descendente", () => {
    const r = applyFilters(all, { ...DEFAULT_FILTERS, sort: "total" }, none);
    const sum = (p: Pokemon) => p.stats.reduce((a, b) => a + b, 0);
    expect(sum(r[0])).toBeGreaterThanOrEqual(sum(r[1]));
  });

  it("no muta el arreglo original", () => {
    const copy = all.map((p) => p.id);
    applyFilters(all, { ...DEFAULT_FILTERS, sort: "name" }, none);
    expect(all.map((p) => p.id)).toEqual(copy);
  });
});

describe("helpers", () => {
  it("cuenta filtros activos", () => {
    expect(countActiveFilters(DEFAULT_FILTERS)).toBe(0);
    expect(countActiveFilters({ ...DEFAULT_FILTERS, query: "a", type: "fire" })).toBe(2);
  });

  it("lista habilidades únicas", () => {
    const list = uniqueAbilities(all);
    expect(new Set(list).size).toBe(list.length);
    expect(list.length).toBeGreaterThan(200);
  });

  it("agrupa la familia evolutiva por etapas", () => {
    const stages = evolutionFamily(all, all[3]); // Charmander
    expect(stages.map((s) => s.map((p) => p.id))).toEqual([[4], [5], [6]]);
  });
});
