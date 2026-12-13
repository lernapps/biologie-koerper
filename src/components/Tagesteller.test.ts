import { expect, test } from "vite-plus/test";
import {
  about,
  check,
  describe,
  generate,
  groupsOf,
  mistakes,
  missing,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
  type Food,
  type Props,
} from "./Tagesteller.ts";

const foods: Food[] = [
  { id: "brot", label: "Brot", group: "getreide", vegetarisch: true },
  { id: "gemuese", label: "Gemüse", group: "gemuese", vegetarisch: true },
  { id: "ei", label: "Ei", group: "eiweiss", vegetarisch: true },
  { id: "huhn", label: "Hähnchen", group: "eiweiss", vegetarisch: false },
  { id: "wasser", label: "Wasser", group: "getraenk", vegetarisch: true },
];
const props: Props = {
  tasks: [
    { text: "Jona", vegetarian: false, needs: ["getreide", "gemuese", "eiweiss"] },
    { text: "Selin ohne Fleisch", vegetarian: true, needs: ["getreide", "gemuese", "eiweiss"] },
  ],
  foods,
  groups: {
    getreide: "Getreide",
    gemuese: "Gemüse",
    obst: "Obst",
    eiweiss: "Eiweiß",
    milch: "Milch",
    fett: "Fett",
    getraenk: "Getränk",
  },
  messages: { missing: "fehlt: {group}", meat: "Fleisch: {food}", empty: "leer" },
};

test("the solution passes and the drink plate fails for every task", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task, props), props)).toBe(true);
    expect(check(task, wrong(task), props)).toBe(false);
    for (const answer of mistakes(task, props)) if (answer) expect(check(task, answer, props)).toBe(false);
    expect(params(task, props, "de")["Aufgabe"]).toBe(props.tasks[task.index]?.text);
  }
});

test("other right plates count: more foods, as long as every group is there", () => {
  const task = generate(1, props);
  expect(check(task, { foods: ["brot", "gemuese", "huhn", "wasser"] }, props)).toBe(true);
  expect(groupsOf({ foods: ["brot", "wasser"] }, foods).sort()).toEqual(["getraenk", "getreide"]);
  expect(missing(task, { foods: ["brot"] }, foods)).toEqual(["gemuese", "eiweiss"]);
});

test("milk products count as protein", () => {
  const task = generate(1, props);
  const milk: Food = { id: "joghurt", label: "Joghurt", group: "milch", vegetarisch: true };
  const more = { ...props, foods: [...foods, milk] };
  const t = generate(1, more);
  expect(check(t, { foods: ["brot", "gemuese", "joghurt"] }, more)).toBe(true);
  expect(task.needs).toContain("eiweiss");
});

test("a vegetarian plate may not have meat", () => {
  const task = generate(2, props);
  expect(check(task, { foods: ["brot", "gemuese", "huhn"] }, props)).toBe(false);
  expect(reason(task, { foods: ["brot", "gemuese", "huhn"] }, props)).toBe("Fleisch: Hähnchen");
});

test("each typical mistake gets its own message", () => {
  const task = generate(1, props);
  expect(reason(task, { foods: [] }, props)).toBe("leer");
  expect(reason(task, { foods: ["brot", "gemuese"] }, props)).toBe("fehlt: Eiweiß");
  expect(reason(task, solution(task, props), props)).toBeUndefined();
});

test("describe, show and template", () => {
  const task = generate(2, props);
  expect(describe(task, props, "de").solution).toContain("Ohne Fleisch");
  expect(show({ foods: ["brot", "ei"] }, task, props)).toBe("Brot, Ei");
  expect(template(props, "de")).toContain("{Aufgabe}");
  expect(about.mistakes.length).toBe(2);
});
