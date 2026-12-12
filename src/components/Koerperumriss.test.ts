import { expect, test } from "vite-plus/test";
import { parts, type Part } from "./KoerperumrissZeichnung.ts";

const ids = (list: Part[]): string[] =>
  list.flatMap((part) => [...(part.a["id"] ? [part.a["id"]] : []), ...ids(part.c ?? [])]);

test("the drawing has the outline and each layer as a group, and the placeholders for later layers", () => {
  const all = ids(parts);
  for (const layer of ["umriss", "skelett", "muskeln", "verdauung"]) expect(all).toContain(`ebene-${layer}`);
  for (const layer of ["atmung", "kreislauf", "nerven"]) expect(all).toContain(`ebene-${layer}`);
});

test("the drawing has no text, script or link to the outside", () => {
  const json = JSON.stringify(parts);
  expect(json).not.toMatch(/"t":"(text|script|image|use|a)"/);
  expect(json).not.toMatch(/https?:/);
});

test("every pattern a layer uses is defined", () => {
  const all = ids(parts);
  const used = [...JSON.stringify(parts).matchAll(/url\(#([a-z0-9-]+)\)/g)].map((m) => m[1]);
  for (const id of used) expect(all).toContain(id);
});
