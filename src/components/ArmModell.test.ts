import { expect, test } from "vite-plus/test";
import { about, angle, check, describe, generate, reason, show, solution, wrong, type Props } from "./ArmModell.ts";

const props: Props = {
  tasks: [
    { text: "Beuge den Arm.", goal: "gebeugt" },
    { text: "Strecke den Arm.", goal: "gestreckt" },
  ],
  messages: {
    both: "both",
    extensorForBending: "extensor",
    flexorForStraightening: "flexor",
    tooLittle: "little",
    opposite: "opposite",
    none: "none",
  },
};

test("the tasks come in turn and the right answer passes, the wrong one fails", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.goal).toBe(props.tasks[task.index]?.goal);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
  expect(generate(1, props).goal).toBe("gebeugt");
  expect(generate(2, props).goal).toBe("gestreckt");
});

test("other right answers count: the right muscle a little less, the other a little tensed", () => {
  const bend = generate(1, props);
  expect(check(bend, { beuger: 80, strecker: 10 })).toBe(true);
  expect(check(bend, { beuger: 100, strecker: 25 })).toBe(true);
  const straight = generate(2, props);
  expect(check(straight, { beuger: 10, strecker: 80 })).toBe(true);
});

test("the elbow angle follows the difference of the muscles", () => {
  expect(angle({ beuger: 0, strecker: 0 })).toBe(70);
  expect(angle({ beuger: 100, strecker: 0 })).toBe(140);
  expect(angle({ beuger: 0, strecker: 100 })).toBe(0);
  expect(angle({ beuger: 100, strecker: 100 })).toBe(70);
});

test("each typical mistake gets its own message", () => {
  const bend = generate(1, props);
  const straight = generate(2, props);
  expect(reason(bend, { beuger: 100, strecker: 100 }, props)).toBe("both");
  expect(reason(bend, { beuger: 0, strecker: 100 }, props)).toBe("extensor");
  expect(reason(straight, { beuger: 100, strecker: 0 }, props)).toBe("flexor");
  expect(reason(bend, { beuger: 40, strecker: 0 }, props)).toBe("little");
  expect(reason(bend, { beuger: 100, strecker: 50 }, props)).toBe("opposite");
  expect(reason(bend, { beuger: 0, strecker: 0 }, props)).toBe("none");
  expect(reason(bend, { beuger: 100, strecker: 0 }, props)).toBeUndefined();
});

test("describe states the task and its solution", () => {
  const text = describe(generate(1, props), props, "de");
  expect(text.task).toContain("Beuge den Arm.");
  expect(text.solution).toContain("Beuger zieht ganz fest");
  expect(show({ beuger: 100, strecker: 0 })).toBe("Beuger 100 %, Strecker 0 %");
  expect(about.mistakes.length).toBe(2);
});
