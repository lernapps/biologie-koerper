// The logic of NachweisLabor.vue, a small virtual lab for the food tests (iodine for starch, grease spot for fat, test
// strip for glucose): pure functions, which the build tests over fixed seeds. A task names a question ("Does the bread
// contain starch?"). The learner plans a test: which food (the sample), which test agent (the reagent) and whether to
// run a control with water. A good plan tests the named food with the agent for that nutrient and has a control; only
// then can the result be read. The lab shows the result of the planned test, in colour and in words.

export type Nutrient = "staerke" | "fett" | "zucker";

/** A food of the data file: what it contains. */
export interface Food {
  id: string;
  label: string;
  staerke: boolean;
  fett: boolean;
  zucker: boolean;
}

/** A test agent: the nutrient it shows, and what a positive and a negative result look like in words. */
export interface Reagent {
  id: "iod" | "fettfleck" | "glucose";
  label: string;
  nutrient: Nutrient;
  positive: string;
  negative: string;
}

/** The props the logic needs. */
export interface Props {
  tasks: readonly { text: string; nutrient: Nutrient; food: string }[];
  foods: readonly Food[];
  reagents: readonly Reagent[];
  messages?: {
    /** The agent shows another nutrient. */
    wrongReagent: string;
    /** The sample is not the food of the question. */
    wrongFood: string;
    /** No control with water. */
    noControl: string;
  };
}

/** The task: which question, and its nutrient and food. */
export interface Task {
  index: number;
  nutrient: Nutrient;
  food: string;
}

/** What the learner planned. */
export interface Answer {
  food: string;
  reagent: string;
  control: "wasser" | "keine";
}

/** The task of `seed`: the tasks of the props in turn. */
export function generate(seed: number, props?: Props): Task {
  const count = props?.tasks.length ?? 1;
  const index = (Math.max(1, seed) - 1) % count;
  const task = props?.tasks[index];
  return { index, nutrient: task?.nutrient ?? "staerke", food: task?.food ?? "brot" };
}

const reagentOf = (props: Props, id: string) => props.reagents.find((r) => r.id === id);

/** Whether the food contains the nutrient. */
export function contains(food: Food | undefined, nutrient: Nutrient): boolean {
  return food ? food[nutrient] : false;
}

/** The result of a test: positive or negative, for the food of the plan and for the water of the control. */
export function result(props: Props, food: string, reagent: string): "positive" | "negative" | undefined {
  const r = reagentOf(props, reagent);
  const f = props.foods.find((x) => x.id === food);
  if (!r || !f) return undefined;
  return contains(f, r.nutrient) ? "positive" : "negative";
}

/** Whether the plan tests the named food with the right agent and has a control with water. */
export function check(task: Task, answer: Answer, props?: Props): boolean {
  const r = props ? reagentOf(props, answer.reagent) : undefined;
  const right = props ? r?.nutrient === task.nutrient : answer.reagent === defaultReagent(task.nutrient);
  return answer.food === task.food && right && answer.control === "wasser";
}

/** The agent of a nutrient, when the props are not at hand. */
const defaultReagent = (nutrient: Nutrient): string =>
  nutrient === "staerke" ? "iod" : nutrient === "fett" ? "fettfleck" : "glucose";

/** The right answer. */
export function solution(task: Task): Answer {
  return { food: task.food, reagent: defaultReagent(task.nutrient), control: "wasser" };
}

/** A wrong answer: no control. */
export function wrong(task: Task): Answer {
  return { ...solution(task), control: "keine" };
}

/** The app's message for a wrong plan, or none. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const messages = props.messages;
  if (!messages || check(task, answer, props)) return undefined;
  const r = reagentOf(props, answer.reagent);
  if (r?.nutrient !== task.nutrient) return messages.wrongReagent;
  if (answer.food !== task.food) return messages.wrongFood;
  return messages.noControl;
}

/** An answer as text. */
export function show(answer: Answer, _task?: Task, props?: Props, _lang?: string): string {
  const food = props?.foods.find((f) => f.id === answer.food)?.label ?? answer.food;
  const reagent = reagentOf(props ?? { tasks: [], foods: [], reagents: [] }, answer.reagent)?.label ?? answer.reagent;
  return `${food}, ${reagent}, ${answer.control === "wasser" ? "mit Kontrolle (Wasser)" : "ohne Kontrolle"}`;
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const food = props.foods.find((f) => f.id === task.food)?.label ?? task.food;
  const reagent = props.reagents.find((r) => r.nutrient === task.nutrient)?.label ?? "";
  return {
    task: `${props.tasks[task.index]?.text ?? ""} Du wählst eine Probe, ein Nachweismittel und ob du eine Kontrolle mit Wasser machst.`,
    solution: `Probe: ${food}. Nachweismittel: ${reagent}. Kontrolle: ja, mit Wasser. Nur mit Kontrolle kannst du das Ergebnis deuten.`,
  };
}

/** The task once, with {Aufgabe} for the sentence that changes. */
export function template(_props: Props, _lang: string): string {
  return "Plane einen Nachweis. {Aufgabe}";
}

/** What sets a task: its sentence. */
export function params(task: Task, props: Props, _lang: string): Record<string, string> {
  return { Aufgabe: props.tasks[task.index]?.text ?? "" };
}

/** The answers of the typical mistakes of about.mistakes: a wrong agent, no control. */
export function mistakes(task: Task, props?: Props): (Answer | undefined)[] {
  const other = defaultReagent(task.nutrient) === "iod" ? "fettfleck" : "iod";
  void props;
  return [{ ...solution(task), reagent: other }, wrong(task)];
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein kleines virtuelles Labor: Das Kind plant einen Nachweis für eine Frage (zum Beispiel: Enthält das Brot Stärke?). Es wählt die Probe, das Nachweismittel (Iodlösung für Stärke, Fettfleckprobe für Fett, Teststreifen für Traubenzucker) und ob es eine Kontrolle mit Wasser macht. Das Labor zeigt das Ergebnis.",
  answer: "Probe, Nachweismittel und Kontrolle (ja oder nein).",
  correct:
    "Richtig, wenn die Probe das gefragte Lebensmittel ist, das Nachweismittel zum Nährstoff passt und eine Kontrolle mit Wasser dabei ist.",
  mistakes: [
    "Ein Nachweismittel für einen anderen Nährstoff gewählt, zum Beispiel Iod für Fett.",
    "Keine Kontrolle mit Wasser: Dann kann man das Ergebnis nicht deuten.",
  ],
};
