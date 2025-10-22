<template>
  <component
    :is="tag"
    :class="['button', `button_${variant}`, { button_outline: outline }]"
    :href="href"
  >
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
const {
  href,
  variant = "accent",
  outline = false,
} = defineProps<{
  href?: string;
  variant?: "accent" | "secondary";
  outline?: boolean;
}>();

const tag = computed(() => (href ? "a" : "button"));
</script>

<style scoped>
.button {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.625em;
  border-radius: var(--border-rad-lg);
  font-weight: 700;
  transition:
    border-radius 0.3s,
    background-color 0.3s,
    color 0.3s;

  &:hover {
    border-radius: var(--border-rad-sm);
  }

  &:disabled {
    pointer-events: none;
  }
}

.button_accent {
  border: 1px solid var(--cl-black);
  background-color: var(--cl-lime);
  color: var(--cl-black);

  &.button_outline {
    border: 1px solid var(--cl-lime);
    background-color: transparent;
    color: var(--cl-lime);
  }
}

.button_secondary {
  border: 1px solid var(--cl-black);
  background-color: var(--cl-black);
  color: var(--cl-white);

  &.button_outline {
    background-color: transparent;
    color: var(--cl-black);

    &:hover {
      background-color: var(--cl-black);
      color: var(--cl-white);
    }
  }
}
</style>
