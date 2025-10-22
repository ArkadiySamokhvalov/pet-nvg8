<template>
  <div :class="['accordion', { accordion_open: show }]">
    <AppButton
      :id="'question-' + id"
      class="accordion__trigger"
      variant="secondary"
      :outline="!show"
      :disabled="open"
      :aria-expanded="show"
      :aria-controls="id"
      @click="toggle"
    >
      {{ question }}
    </AppButton>

    <Transition
      name="accordion"
      @before-enter="onBeforeEnter"
      @enter="onEnter"
      @before-leave="onBeforeLeave"
      @leave="onLeave"
    >
      <div
        v-show="show"
        :id="id"
        class="accordion__answer"
        aria-labelledby="'question-' + id"
      >
        <div>
          <div
            v-for="answer of answers"
            :key="'answer-' + answer"
            class="accordion__content"
            v-html="answer"
          ></div>
        </div>

        <AppIcon class="accordion__icon" name="avatar" aria-hidden="true" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const { question, answers, open } = defineProps<{
  id: string;
  question: string;
  answers: string[];
  open?: boolean;
}>();

const show = ref(open ?? false);

function toggle() {
  if (open) return;
  show.value = !show.value;
}

function onBeforeEnter(el: Element) {
  const element = el as HTMLElement;
  element.style.height = "0";
}

function onEnter(el: Element) {
  const element = el as HTMLElement;
  element.style.height = `${el.scrollHeight}px`;
}

function onBeforeLeave(el: Element) {
  const element = el as HTMLElement;
  element.style.height = `${el.scrollHeight}px`;
}

function onLeave(el: Element) {
  const element = el as HTMLElement;
  element.style.height = "0";
}
</script>

<style scoped>
.accordion__trigger {
  padding: 0.75em 1em;
  text-align: left;
}

.accordion__answer {
  display: flex;
  gap: var(--sp-3xs);
  max-width: 80%;
  margin-left: auto;
  margin-top: var(--sp-s);
  overflow: hidden;
  transition: 0.3s ease-out;
}

.accordion__content {
  padding: 1em;
  width: 100%;
  border: 1px solid var(--cl-black);
  border-radius: var(--border-rad-md);
  background-color: var(--cl-white);
  text-align: left;

  &:not(:only-child):nth-child(1) {
    border-bottom-right-radius: var(--border-rad-sm);
  }

  &:nth-child(2) {
    border-top-right-radius: var(--border-rad-sm);
  }
}

.accordion__content + .accordion__content {
  margin-top: var(--sp-3xs);
}

.accordion__icon {
  flex-shrink: 0;
  width: 1.5em;
  height: 1.5em;
  align-self: end;
}
</style>
