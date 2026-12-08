// The logic of Tagesteller.vue, a plate that the learner fills for an invented person (Jona, Selin, Mia): pure
// functions, which the build tests over fixed seeds. A task names a person and what the plate must cover. The foods are
// the records of src/data/teller.yaml. A plate is balanced for the task when it has at least one food of each of the
// groups the task asks for, and when it keeps to the person's wish (vegetarian). The plate shows the energy of the
// foods in kilocalories as information; no task judges what a child should eat.

export type Group = "getreide" | "gemuese" | "obst" | "eiweiss" | "milch" | "fett" | "getraenk";

/** A food of the data file. */
export interface Food {
  id: string;
  label: string;
  group: Group;
  vegetarisch: boolean;
  kcal: number;
}

/** The props the logic needs. */
export interface Props {
  tasks: readonly { text: string; vegetarian: boolean; needs: readonly Group[] }[];
  foods: readonly Food[];
  messages?: {
    /** A group the task asks for is missing; {group} is its name. */
    missing: string;
    /** There is meat or fish on a plate that should be vegetarian; {food} is the food. */
    meat: string;
    /** The plate is empty. */
    empty: string;
  };
  /** The names of the groups for the messages. */
  groups?: Record<Group, string>;
}

/** The task: which text, whether vegetarian and which groups the plate needs. */
export interface Task {
  index: number;
  vegetarian: boolean;
  needs: readonly Group[];
  /** The foods of the data file, which check needs to know the group of each food. */
  foods: readonly Food[];
}

/** The ids of the foods on the plate. */
export interface Answer {
  foods: string[];
}

/** The task of `seed`: the tasks of the props in turn. */
export function generate(seed: number, props?: Props): Task {
  const count = props?.tasks.length ?? 1;
  const index = (Math.max(1, seed) - 1) % count;
  const task = props?.tasks[index];
  return {
    index,
    vegetarian: task?.vegetarian ?? false,
    needs: task?.needs ?? ["getreide", "gemuese", "eiweiss"],
    foods: props?.foods ?? REFERENCE,
  };
}

/** The groups on a plate. */
export function groupsOf(answer: Answer, foods: readonly Food[]): Group[] {
  const set = new Set<Group>();
  for (const id of answer.foods) {
    const food = foods.find((f) => f.id === id);
    if (food) set.add(food.group);
  }
  return [...set];
}

/** The groups the task needs that the plate does not have yet; a plate also counts eggs, pulses and milk together as protein. */
export function missing(task: Task, answer: Answer, foods: readonly Food[]): Group[] {
  const have = new Set(groupsOf(answer, foods));
  return task.needs.filter((group) => !have.has(group));
}

/** The meat or fish of a plate, if the task asks for a vegetarian one. */
export function meatOn(task: Task, answer: Answer, foods: readonly Food[]): Food | undefined {
  if (!task.vegetarian) return undefined;
  return answer.foods.map((id) => foods.find((f) => f.id === id)).find((f) => f && !f.vegetarisch);
}

/** Whether the plate covers every group of the task and keeps to the wish. */
export function check(task: Task, answer: Answer, _props?: Props): boolean {
  return missing(task, answer, task.foods).length === 0 && !meatOn(task, answer, task.foods);
}

/** A small set of foods for the logic when the props are not at hand (the build's tests give them). */
const REFERENCE: readonly Food[] = [
  { id: "vollkornbrot", label: "Vollkornbrot", group: "getreide", vegetarisch: true, kcal: 200 },
  { id: "gemuese", label: "Gemüse", group: "gemuese", vegetarisch: true, kcal: 40 },
  { id: "apfel", label: "Apfel", group: "obst", vegetarisch: true, kcal: 70 },
  { id: "ei", label: "Ei", group: "eiweiss", vegetarisch: true, kcal: 80 },
  { id: "joghurt", label: "Joghurt", group: "milch", vegetarisch: true, kcal: 100 },
  { id: "oel", label: "Öl", group: "fett", vegetarisch: true, kcal: 90 },
  { id: "wasser", label: "Wasser", group: "getraenk", vegetarisch: true, kcal: 0 },
  { id: "haehnchen", label: "Hähnchen", group: "eiweiss", vegetarisch: false, kcal: 200 },
];

/** The ids of one food for each group the task needs, vegetarian ones. */
export function solution(task: Task, props?: Props): Answer {
  const foods = props?.foods ?? task.foods;
  return {
    foods: task.needs.map((group) => foods.find((f) => f.group === group && f.vegetarisch)?.id ?? "").filter(Boolean),
  };
}

/** A wrong answer: only drinks. */
export function wrong(_task: Task): Answer {
  return { foods: ["wasser"] };
}

/** The app's message for a wrong plate, or none. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const messages = props.messages;
  if (!messages || check(task, answer, props)) return undefined;
  if (answer.foods.length === 0) return messages.empty;
  const meat = meatOn(task, answer, props.foods);
  if (meat) return messages.meat.replace("{food}", meat.label);
  const names = missing(task, answer, props.foods).map((group) => props.groups?.[group] ?? group);
  return messages.missing.replace("{group}", names.join(", "));
}

/** An answer as text. */
export function show(answer: Answer, _task?: Task, props?: Props, _lang?: string): string {
  return answer.foods.map((id) => props?.foods.find((f) => f.id === id)?.label ?? id).join(", ") || "(leer)";
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const names = task.needs.map((group) => props.groups?.[group] ?? group).join(", ");
  return {
    task: `${props.tasks[task.index]?.text ?? ""} Du legst Lebensmittel auf den Teller.`,
    solution: `Ein Teller ist ausgewogen, wenn er von diesen Gruppen etwas hat: ${names}.${task.vegetarian ? " Ohne Fleisch und Fisch." : ""}`,
  };
}

/** The task once, with {Aufgabe} for the sentence that changes. */
export function template(_props: Props, _lang: string): string {
  return "Stelle einen Teller zusammen. {Aufgabe}";
}

/** What sets a task: its sentence. */
export function params(task: Task, props: Props, _lang: string): Record<string, string> {
  return { Aufgabe: props.tasks[task.index]?.text ?? "" };
}

/** The answers of the typical mistakes of about.mistakes: a plate with only drinks, one with a food too few. */
export function mistakes(task: Task, props?: Props): (Answer | undefined)[] {
  const full = solution(task, props);
  return [{ foods: ["wasser"] }, { foods: full.foods.slice(1) }];
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein Teller, den das Kind für eine erfundene Person füllt: Es legt Lebensmittel aus einer Liste auf den Teller. Die Aufgabe nennt, welche Lebensmittelgruppen auf dem Teller vorkommen sollen (zum Beispiel Getreide, Gemüse und Eiweiß), manchmal ohne Fleisch und Fisch. Der Teller zeigt zu jedem Lebensmittel die Energie in Kilokalorien.",
  answer: "Die Lebensmittel auf dem Teller.",
  correct:
    "Richtig, wenn von jeder verlangten Gruppe etwas auf dem Teller liegt und, wo verlangt, kein Fleisch oder Fisch.",
  mistakes: [
    "Nur ein Getränk auf dem Teller: Es fehlen die Gruppen, die den Körper mit Nährstoffen versorgen.",
    "Eine verlangte Gruppe fehlt, zum Beispiel Gemüse oder Eiweiß.",
  ],
};
