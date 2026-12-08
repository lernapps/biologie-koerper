<script setup lang="ts">
// A plate that the learner fills with foods for an invented person. The foods come from the data file; the plate shows
// which food groups it covers and the energy of the foods as information. It is the input of a task (Tagesteller.ts):
// it emits the foods on the plate. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { generate, groupsOf, type Group } from "./Tagesteller.ts";

const props = defineProps<{
  /** The tasks: each a text, whether the plate is vegetarian and the groups it must cover, in the order of the task numbers. */
  tasks: {
    text: string;
    vegetarian: boolean;
    needs: ("getreide" | "gemuese" | "obst" | "eiweiss" | "milch" | "fett" | "getraenk")[];
  }[];
  /** The foods to choose from: the records of the data file. */
  foods: {
    id: string;
    label: string;
    group: "getreide" | "gemuese" | "obst" | "eiweiss" | "milch" | "fett" | "getraenk";
    vegetarisch: boolean;
    kcal: number;
  }[];
  /** The names of the food groups. */
  groups: {
    getreide: string;
    gemuese: string;
    obst: string;
    eiweiss: string;
    milch: string;
    fett: string;
    getraenk: string;
  };
  /** The app's messages for the typical mistakes. */
  messages: { missing: string; meat: string; empty: string };
  /** The heading of the list of foods and of the plate. */
  listHeading: string;
  plateHeading: string;
  /** The sentence about the groups on the plate, with {groups}, and the word for none. */
  covers: string;
  none: string;
  /** The sentence about the energy, with {kcal} and {kj}. */
  energy: string;
  /** The labels of the button that puts a food on the plate and that takes it off, with {food}. */
  addLabel: string;
  removeLabel: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the plate gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ foods: string[] } | undefined] }>();

const task = computed(() => generate(props.seed, props));
const onPlate = ref<string[]>([]);
const taskText = computed(() => props.tasks[task.value.index]?.text ?? "");
// vegetarian tasks show only vegetarian foods
const offered = computed(() => props.foods.filter((f) => !task.value.vegetarian || f.vegetarisch));
const plateFoods = computed(() =>
  onPlate.value.map((id) => props.foods.find((f) => f.id === id)).filter((f) => f !== undefined),
);
const kcal = computed(() => plateFoods.value.reduce((sum, f) => sum + f.kcal, 0));
const kj = computed(() => Math.round((kcal.value * 4.184) / 10) * 10);
const coveredGroups = computed(() =>
  groupsOf({ foods: onPlate.value }, props.foods)
    .map((g: Group) => props.groups[g])
    .join(", "),
);

function toggle(id: string): void {
  onPlate.value = onPlate.value.includes(id) ? onPlate.value.filter((x) => x !== id) : [...onPlate.value, id];
  emit("answer", { foods: onPlate.value });
}
const label = (template: string, food: string) => template.replace("{food}", food);
</script>

<template>
  <div class="teller">
    <p class="teller-aufgabe">{{ taskText }}</p>
    <div class="teller-spalten">
      <div class="teller-liste">
        <p class="teller-titel">{{ listHeading }}</p>
        <ul class="teller-knoepfe">
          <li v-for="f in offered" :key="f.id">
            <button
              type="button"
              class="teller-knopf"
              :aria-pressed="onPlate.includes(f.id)"
              :aria-label="label(onPlate.includes(f.id) ? removeLabel : addLabel, f.label)"
              @click="toggle(f.id)"
            >
              <span>{{ f.label }}</span>
              <span class="teller-kcal">{{ f.kcal }} kcal</span>
            </button>
          </li>
        </ul>
      </div>
      <div class="teller-platte" aria-live="polite">
        <p class="teller-titel">{{ plateHeading }}</p>
        <ul v-if="plateFoods.length" class="teller-speisen">
          <li v-for="f in plateFoods" :key="f.id">{{ f.label }}</li>
        </ul>
        <p v-else class="teller-leer">{{ none }}</p>
        <p class="teller-info">{{ covers.replace("{groups}", coveredGroups || none) }}</p>
        <p class="teller-info">{{ energy.replace("{kcal}", String(kcal)).replace("{kj}", String(kj)) }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.teller {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.teller-aufgabe {
  margin: 0;
  font-weight: 600;
}

.teller-spalten {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 1rem;
}

.teller-titel {
  margin: 0 0 0.25rem;
  font-weight: 600;
}

.teller-knoepfe,
.teller-speisen {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.teller-knopf {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.375rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.teller-knopf[aria-pressed="true"] {
  border-color: var(--page-accent);
  background: var(--page-surface);
  font-weight: 700;
}

.teller-kcal {
  flex: none;
  color: var(--page-muted);
}

.teller-platte {
  padding: 0.75rem;
  border: 2px dashed var(--page-border);
  border-radius: 50% / 12%;
  background: var(--page-surface);
}

.teller-speisen li {
  padding: 0.125rem 0;
}

.teller-leer,
.teller-info {
  margin: 0.25rem 0 0;
  color: var(--page-muted);
}
</style>
