// The logic of ArmModell.vue, a model of an arm with two muscles, the flexor (Beuger) and the extensor (Strecker): pure
// functions, which the build tests over fixed seeds (the exercise contract). A task asks for a pose of the forearm; an
// answer is how strongly the learner tenses each muscle (0 to 100). The model: the forearm bends more the more the
// flexor pulls and the less the extensor pulls. The explainer checks an answer with check and gives the message of
// reason; describe states a task and its solution, about says what the exercise is for a tutor.

/** The poses a task can ask for. */
export type Goal = "gebeugt" | "gestreckt";

/** The props the logic needs: the tasks and the app's messages for the typical mistakes. */
export interface Props {
  tasks: readonly { text: string; goal: Goal }[];
  messages?: {
    /** Both muscles pull. */
    both: string;
    /** The extensor pulls where the arm should bend. */
    extensorForBending: string;
    /** The flexor pulls where the arm should straighten. */
    flexorForStraightening: string;
    /** The right muscle pulls, but the arm is not in the pose yet. */
    tooLittle: string;
    /** The right muscle pulls enough, but its opposite muscle still tenses. */
    opposite: string;
    /** Neither muscle pulls. */
    none: string;
  };
}

/** The task: which pose, and which text of the props. */
export interface Task {
  index: number;
  goal: Goal;
}

/** How strongly each muscle is tensed, 0 (loose) to 100 (as hard as it can). */
export interface Answer {
  beuger: number;
  strecker: number;
}

/** The angle of the elbow in degrees: 0 is the straight arm, 140 the fully bent one; 70 with both muscles loose. */
export const angle = (answer: Answer): number => {
  const value = 70 + 0.7 * (answer.beuger - answer.strecker);
  return Math.max(0, Math.min(140, value));
};

/** The most the opposite muscle may tense for the pose to count as one muscle's work. */
const LOOSE = 25;
/** The angle from which the arm counts as bent, and up to which as straight. */
const BENT = 105;
const STRAIGHT = 35;

/** The task of `seed`: the tasks of the props in turn. */
export function generate(seed: number, props?: Props): Task {
  const count = props?.tasks.length ?? 1;
  const index = (Math.max(1, seed) - 1) % count;
  return { index, goal: props?.tasks[index]?.goal ?? "gebeugt" };
}

/** Whether the arm is in the pose, pulled by the right muscle while its opposite stays loose. */
export function check(task: Task, answer: Answer): boolean {
  const a = angle(answer);
  return task.goal === "gebeugt" ? a >= BENT && answer.strecker <= LOOSE : a <= STRAIGHT && answer.beuger <= LOOSE;
}

/** The right answer: the right muscle at full strength, the other loose. */
export function solution(task: Task): Answer {
  return task.goal === "gebeugt" ? { beuger: 100, strecker: 0 } : { beuger: 0, strecker: 100 };
}

/** A wrong answer: the wrong muscle pulls. */
export function wrong(task: Task): Answer {
  return task.goal === "gebeugt" ? { beuger: 0, strecker: 100 } : { beuger: 100, strecker: 0 };
}

/** The app's message for a wrong answer, from the props, or none. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const messages = props.messages;
  if (!messages || check(task, answer)) return undefined;
  const bending = task.goal === "gebeugt";
  const right = bending ? answer.beuger : answer.strecker;
  const other = bending ? answer.strecker : answer.beuger;
  if (answer.beuger <= LOOSE && answer.strecker <= LOOSE) return messages.none;
  if (answer.beuger >= 60 && answer.strecker >= 60) return messages.both;
  if (other > right) return bending ? messages.extensorForBending : messages.flexorForStraightening;
  if (other > LOOSE) return messages.opposite;
  return messages.tooLittle;
}

/** An answer as text. */
export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return `Beuger ${answer.beuger} %, Strecker ${answer.strecker} %`;
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const text = props.tasks[task.index]?.text ?? "";
  const s = solution(task);
  return {
    task: `${text} Du stellst ein, wie stark der Beuger und der Strecker ziehen.`,
    solution:
      task.goal === "gebeugt"
        ? `Der Beuger zieht, der Strecker lässt locker, zum Beispiel Beuger ${s.beuger} % und Strecker ${s.strecker} %.`
        : `Der Strecker zieht, der Beuger lässt locker, zum Beispiel Strecker ${s.strecker} % und Beuger ${s.beuger} %.`,
  };
}

/** The task once, with {Aufgabe} for the sentence that changes: the pose the arm should have. */
export function template(_props: Props, _lang: string): string {
  return "Stelle mit den beiden Reglern ein, wie stark Beuger und Strecker ziehen. {Aufgabe}";
}

/** What sets a task: its sentence. */
export function params(task: Task, props: Props, _lang: string): Record<string, string> {
  return { Aufgabe: props.tasks[task.index]?.text ?? "" };
}

/** The answer each typical mistake of about.mistakes gives: both muscles pull; the wrong muscle pulls. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  return [{ beuger: 100, strecker: 100 }, wrong(task)];
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein Modell des Arms mit zwei Muskeln: Beuger auf der Oberseite, Strecker auf der Unterseite des Oberarms. Das Kind stellt mit zwei Reglern ein, wie stark jeder Muskel zieht, und der Unterarm bewegt sich im Ellbogengelenk. Die Aufgabe nennt die Stellung, die der Arm haben soll (gebeugt oder gestreckt).",
  answer:
    "Die Spannung beider Muskeln, je von 0 bis 100 Prozent; geprüft wird, ob der Arm in der Stellung ist und nur der passende Muskel zieht.",
  correct: "Richtig, wenn der Unterarm die verlangte Stellung hat und der Gegenspieler locker ist.",
  mistakes: [
    "Beide Muskeln stark angespannt: sie ziehen gegeneinander, der Arm bleibt steif.",
    "Der falsche Muskel zieht: der Strecker, wo der Arm gebeugt werden soll, oder der Beuger, wo er gestreckt werden soll.",
  ],
};
