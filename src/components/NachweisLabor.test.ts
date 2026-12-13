import { expect, test } from "vite-plus/test";
import {
  about,
  check,
  describe,
  generate,
  mistakes,
  params,
  reason,
  result,
  show,
  solution,
  template,
  wrong,
  type Props,
} from "./NachweisLabor.ts";

const props: Props = {
  tasks: [
    { text: "Enthält das Brot Stärke?", nutrient: "staerke", food: "brot" },
    { text: "Enthält die Butter Fett?", nutrient: "fett", food: "butter" },
    { text: "Enthält der Apfelsaft Traubenzucker?", nutrient: "zucker", food: "saft" },
  ],
  foods: [
    { id: "brot", label: "Brot", staerke: true, fett: false, zucker: false },
    { id: "butter", label: "Butter", staerke: false, fett: true, zucker: false },
    { id: "saft", label: "Apfelsaft", staerke: false, fett: false, zucker: true },
    { id: "wasser", label: "Wasser", staerke: false, fett: false, zucker: false },
  ],
  reagents: [
    { id: "iod", label: "Iodlösung", nutrient: "staerke", positive: "blauviolett", negative: "gelbbraun" },
    { id: "fettfleck", label: "Fettfleckprobe", nutrient: "fett", positive: "Fleck", negative: "kein Fleck" },
    { id: "glucose", label: "Glucose-Teststreifen", nutrient: "zucker", positive: "färbt sich", negative: "bleibt" },
  ],
  messages: { wrongReagent: "reagent", wrongFood: "food", noControl: "control" },
};

test("each task takes its turn; the solution passes and the wrong plan fails", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task), props)).toBe(true);
    expect(check(task, wrong(task), props)).toBe(false);
    for (const answer of mistakes(task, props)) if (answer) expect(check(task, answer, props)).toBe(false);
    expect(params(task, props, "de")["Aufgabe"]).toBe(props.tasks[task.index]?.text);
  }
});

test("the lab shows positive where the food contains the nutrient and negative elsewhere", () => {
  expect(result(props, "brot", "iod")).toBe("positive");
  expect(result(props, "butter", "iod")).toBe("negative");
  expect(result(props, "butter", "fettfleck")).toBe("positive");
  expect(result(props, "wasser", "iod")).toBe("negative");
  expect(result(props, "saft", "glucose")).toBe("positive");
});

test("each typical mistake gets its own message", () => {
  const task = generate(1, props);
  expect(reason(task, { food: "brot", reagent: "fettfleck", control: "wasser" }, props)).toBe("reagent");
  expect(reason(task, { food: "butter", reagent: "iod", control: "wasser" }, props)).toBe("food");
  expect(reason(task, { food: "brot", reagent: "iod", control: "keine" }, props)).toBe("control");
  expect(reason(task, solution(task), props)).toBeUndefined();
});

test("describe, show and template", () => {
  const task = generate(1, props);
  expect(describe(task, props, "de").solution).toContain("Iodlösung");
  expect(show(solution(task), task, props)).toContain("mit Kontrolle");
  expect(template(props, "de")).toContain("{Aufgabe}");
  expect(about.mistakes.length).toBe(2);
});
