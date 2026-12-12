<script setup lang="ts">
// A model of an arm from the side with two muscles that the learner tenses with two sliders: the flexor (Beuger) on top,
// the extensor (Strecker) below. The forearm bends or straightens at the elbow joint. It is the input of a task
// (ArmModell.ts): it emits how strongly each muscle is tensed; the explainer draws "Prüfen", checks and gives the feedback.
// Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { angle, generate } from "./ArmModell.ts";

const props = defineProps<{
  /** The tasks: each a text and the pose it asks for, in the order of the task numbers. */
  tasks: { text: string; goal: "gebeugt" | "gestreckt" }[];
  /** The app's messages for the typical mistakes. */
  messages: {
    both: string;
    extensorForBending: string;
    flexorForStraightening: string;
    tooLittle: string;
    opposite: string;
    none: string;
  };
  /** What the drawing shows, for screen readers. */
  alt: string;
  /** The name of the flexor muscle, for its slider and its drawing. */
  flexor: string;
  /** The name of the extensor muscle. */
  extensor: string;
  /** The name of the joint that the forearm turns in. */
  joint: string;
  /** The label of a slider, with {muscle} for the muscle. */
  slider: string;
  /** The sentence under the drawing, with {angle} for how far the arm is bent in degrees. */
  state: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the model gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ beuger: number; strecker: number }] }>();

const task = computed(() => generate(props.seed, props));
const beuger = ref(0);
const strecker = ref(0);
const touched = ref(false);
const a = computed(() => angle({ beuger: beuger.value, strecker: strecker.value }));

function change(): void {
  touched.value = true;
  emit("answer", { beuger: beuger.value, strecker: strecker.value });
}

// geometry: the upper arm lies horizontally from the shoulder, the forearm turns at the elbow
const SHOULDER = { x: 40, y: 175 };
const ELBOW = { x: 200, y: 175 };
const FORE = 120;
const theta = computed(() => (a.value * Math.PI) / 180);
const hand = computed(() => ({
  x: ELBOW.x + FORE * Math.cos(theta.value),
  y: ELBOW.y - FORE * Math.sin(theta.value),
}));
/** A point on the forearm: `along` from the elbow, `side` to its upper side (positive) in px. */
function onForearm(along: number, side: number) {
  const c = Math.cos(theta.value);
  const s = Math.sin(theta.value);
  return { x: ELBOW.x + along * c + side * s, y: ELBOW.y - along * s + side * c };
}
const tension = (value: number) => value / 100;
const flexorPath = computed(() => {
  const from = { x: 70, y: 160 };
  const to = onForearm(30, 11);
  const bulge = 4 + 18 * tension(beuger.value);
  const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 - bulge };
  return `M${from.x} ${from.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`;
});
const extensorPath = computed(() => {
  const from = { x: 70, y: 190 };
  const to = onForearm(-8, -10);
  const bulge = 4 + 18 * tension(strecker.value);
  const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 + bulge };
  return `M${from.x} ${from.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`;
});
const stroke = (value: number) => 7 + 12 * tension(value);
const stateText = computed(() => props.state.replace("{angle}", String(Math.round(a.value))));
const label = (muscle: string) => props.slider.replace("{muscle}", muscle);
const taskText = computed(() => props.tasks[task.value.index]?.text ?? "");
</script>

<template>
  <div class="arm-modell">
    <p class="arm-aufgabe">{{ taskText }}</p>
    <svg viewBox="0 0 400 260" role="img" :aria-label="alt" class="arm-svg" focusable="false">
      <!-- bones: outline, then fill -->
      <g stroke-linecap="round">
        <line :x1="SHOULDER.x" :y1="SHOULDER.y" :x2="ELBOW.x" :y2="ELBOW.y" stroke="#5a4a3a" stroke-width="28" />
        <line :x1="ELBOW.x" :y1="ELBOW.y" :x2="hand.x" :y2="hand.y" stroke="#5a4a3a" stroke-width="24" />
        <line :x1="SHOULDER.x" :y1="SHOULDER.y" :x2="ELBOW.x" :y2="ELBOW.y" stroke="#e8dcc8" stroke-width="22" />
        <line :x1="ELBOW.x" :y1="ELBOW.y" :x2="hand.x" :y2="hand.y" stroke="#e8dcc8" stroke-width="18" />
      </g>
      <!-- the elbow joint -->
      <circle :cx="ELBOW.x" :cy="ELBOW.y" r="13" fill="#8fc1e3" stroke="#1f5d8a" stroke-width="3" />
      <!-- the flexor on top (solid), the extensor below (dashed) -->
      <path :d="flexorPath" fill="none" stroke="#7a1f1f" :stroke-width="stroke(beuger) + 4" stroke-linecap="round" />
      <path :d="flexorPath" fill="none" stroke="#e8a5a0" :stroke-width="stroke(beuger)" stroke-linecap="round" />
      <path
        :d="extensorPath"
        fill="none"
        stroke="#1f3f7a"
        :stroke-width="stroke(strecker) + 4"
        stroke-linecap="round"
      />
      <path
        :d="extensorPath"
        fill="none"
        stroke="#a8c4ec"
        :stroke-width="stroke(strecker)"
        stroke-linecap="round"
        stroke-dasharray="10 5"
      />
    </svg>
    <ul class="arm-legende">
      <li><span class="arm-muster arm-flexor"></span>{{ flexor }}</li>
      <li><span class="arm-muster arm-extensor"></span>{{ extensor }}</li>
      <li><span class="arm-muster arm-gelenk"></span>{{ joint }}</li>
    </ul>
    <p class="arm-status" aria-live="polite">{{ stateText }}</p>
    <div class="arm-regler">
      <label class="arm-zeile">
        <span>{{ label(flexor) }}</span>
        <input v-model.number="beuger" type="range" min="0" max="100" step="5" @input="change" />
        <output>{{ beuger }} %</output>
      </label>
      <label class="arm-zeile">
        <span>{{ label(extensor) }}</span>
        <input v-model.number="strecker" type="range" min="0" max="100" step="5" @input="change" />
        <output>{{ strecker }} %</output>
      </label>
    </div>
  </div>
</template>

<style scoped>
.arm-modell {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.arm-aufgabe {
  margin: 0;
  font-weight: 600;
}

.arm-svg {
  width: 100%;
  max-width: 28rem;
  height: auto;
  background: var(--page-surface);
  border: 1px solid var(--page-border-soft);
  border-radius: 0.5rem;
}

.arm-legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.arm-legende li {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.arm-muster {
  display: inline-block;
  width: 2rem;
  height: 0.75rem;
  border-radius: 0.375rem;
}

.arm-flexor {
  background: #e8a5a0;
  border: 2px solid #7a1f1f;
}

.arm-extensor {
  background: repeating-linear-gradient(90deg, #a8c4ec 0 0.5rem, transparent 0.5rem 0.75rem);
  border: 2px solid #1f3f7a;
}

.arm-gelenk {
  width: 0.9rem;
  height: 0.9rem;
  border-radius: 50%;
  background: #8fc1e3;
  border: 2px solid #1f5d8a;
}

.arm-status {
  margin: 0;
  color: var(--page-muted);
}

.arm-regler {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.arm-zeile {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) 3.5rem;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}

.arm-zeile input {
  width: 100%;
  min-height: 44px;
}

.arm-zeile output {
  text-align: right;
}

@media (max-width: 30rem) {
  .arm-zeile {
    grid-template-columns: minmax(0, 1fr) 3.5rem;
  }

  .arm-zeile input {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}
</style>
