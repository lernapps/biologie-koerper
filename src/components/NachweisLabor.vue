<script setup lang="ts">
// A small virtual lab for the food tests. The learner plans a test (sample, test agent, control with water), runs it and
// sees the result as a coloured field with words. It is the input of a task (NachweisLabor.ts): it emits the plan; the
// explainer draws "Prüfen", checks it and gives the feedback. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { generate, result } from "./NachweisLabor.ts";

const props = defineProps<{
  /** The tasks: each a question, the nutrient it asks for and the id of the food it is about, in the order of the task numbers. */
  tasks: { text: string; nutrient: "staerke" | "fett" | "zucker"; food: string }[];
  /** The foods to choose from: the records of the data file. */
  foods: { id: string; label: string; staerke: boolean; fett: boolean; zucker: boolean }[];
  /** The test agents with the words for a positive and a negative result. */
  reagents: {
    id: "iod" | "fettfleck" | "glucose";
    label: string;
    nutrient: "staerke" | "fett" | "zucker";
    positive: string;
    negative: string;
  }[];
  /** The app's messages for the typical mistakes. */
  messages: { wrongReagent: string; wrongFood: string; noControl: string };
  /** The label of the field for the sample. */
  sampleLabel: string;
  /** The label of the field for the test agent. */
  reagentLabel: string;
  /** The label of the field for the control. */
  controlLabel: string;
  /** The choice that asks to choose. */
  choose: string;
  /** The two choices of the control. */
  controlNone: string;
  controlWater: string;
  /** The button that runs the test. */
  run: string;
  /** The heading of the result, and the word for the control's line. */
  resultHeading: string;
  controlWord: string;
  /** The sentence before any test ran. */
  notYet: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the lab gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ food: string; reagent: string; control: "wasser" | "keine" } | undefined] }>();

const task = computed(() => generate(props.seed, props));
const food = ref("");
const reagent = ref("");
const control = ref<"wasser" | "keine">("keine");
const ran = ref<{ food: string; reagent: string; control: "wasser" | "keine" } | null>(null);

function change(): void {
  ran.value = null;
  emit(
    "answer",
    food.value && reagent.value ? { food: food.value, reagent: reagent.value, control: control.value } : undefined,
  );
}
function runTest(): void {
  if (food.value && reagent.value) ran.value = { food: food.value, reagent: reagent.value, control: control.value };
}

const COLOURS: Record<string, { positive: string; negative: string }> = {
  iod: { positive: "#3b2a7a", negative: "#b8741a" },
  fettfleck: { positive: "#e9d9a8", negative: "#f6f1e3" },
  glucose: { positive: "#2e8b57", negative: "#d9d9a0" },
};

interface Line {
  label: string;
  words: string;
  colour: string;
  spot: boolean;
}
function line(foodId: string, reagentId: string, label: string): Line {
  const r = props.reagents.find((x) => x.id === reagentId);
  const outcome = result(props, foodId, reagentId) ?? "negative";
  const colours = COLOURS[reagentId] ?? COLOURS["iod"];
  return {
    label,
    words: outcome === "positive" ? (r?.positive ?? "") : (r?.negative ?? ""),
    colour: outcome === "positive" ? (colours?.positive ?? "#888") : (colours?.negative ?? "#888"),
    spot: reagentId === "fettfleck" && outcome === "positive",
  };
}
const lines = computed<Line[]>(() => {
  const p = ran.value;
  if (!p) return [];
  const sample = props.foods.find((f) => f.id === p.food)?.label ?? p.food;
  const out = [line(p.food, p.reagent, sample)];
  if (p.control === "wasser")
    out.push(
      line(
        "wasser",
        p.reagent,
        `${props.controlWord}: ${props.foods.find((f) => f.id === "wasser")?.label ?? "Wasser"}`,
      ),
    );
  return out;
});
const samples = computed(() => props.foods.filter((f) => f.id !== "wasser"));
const taskText = computed(() => props.tasks[task.value.index]?.text ?? "");
</script>

<template>
  <div class="labor">
    <p class="labor-aufgabe">{{ taskText }}</p>
    <div class="labor-felder">
      <label class="labor-feld">
        <span>{{ sampleLabel }}</span>
        <select v-model="food" @change="change">
          <option value="" disabled>{{ choose }}</option>
          <option v-for="f in samples" :key="f.id" :value="f.id">{{ f.label }}</option>
        </select>
      </label>
      <label class="labor-feld">
        <span>{{ reagentLabel }}</span>
        <select v-model="reagent" @change="change">
          <option value="" disabled>{{ choose }}</option>
          <option v-for="r in reagents" :key="r.id" :value="r.id">{{ r.label }}</option>
        </select>
      </label>
      <label class="labor-feld">
        <span>{{ controlLabel }}</span>
        <select v-model="control" @change="change">
          <option value="keine">{{ controlNone }}</option>
          <option value="wasser">{{ controlWater }}</option>
        </select>
      </label>
    </div>
    <button type="button" class="labor-knopf" :disabled="!food || !reagent" @click="runTest">{{ run }}</button>
    <div class="labor-ergebnis" aria-live="polite">
      <p class="labor-titel">{{ resultHeading }}</p>
      <p v-if="!lines.length" class="labor-leer">{{ notYet }}</p>
      <ul v-else class="labor-liste">
        <li v-for="l in lines" :key="l.label" class="labor-zeile">
          <span class="labor-feldchen" :style="{ background: l.colour }" :class="{ 'labor-fleck': l.spot }"></span>
          <span
            ><strong>{{ l.label }}:</strong> {{ l.words }}</span
          >
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.labor {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.labor-aufgabe {
  margin: 0;
  font-weight: 600;
}

.labor-felder {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.labor-feld {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 11rem;
  flex: 1 1 11rem;
}

.labor-feld select {
  min-height: 44px;
  padding: 0.25rem 0.5rem;
  font: inherit;
}

.labor-knopf {
  align-self: flex-start;
  min-height: 44px;
  padding: 0 1rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.375rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}

.labor-knopf:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.labor-ergebnis {
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}

.labor-titel {
  margin: 0 0 0.25rem;
  font-weight: 600;
}

.labor-leer {
  margin: 0;
  color: var(--page-muted);
}

.labor-liste {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.labor-zeile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.labor-feldchen {
  flex: none;
  width: 3rem;
  height: 2rem;
  border: 2px solid #1a1a1a;
  border-radius: 0.25rem;
}

.labor-fleck {
  background-image: radial-gradient(circle at 50% 50%, rgb(255 255 255 / 85%) 0 35%, transparent 36%);
}
</style>
