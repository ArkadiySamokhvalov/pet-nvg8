<template>
  <button
    :class="['burger', { burger_active: isOpen }]"
    :aria-expanded="isOpen"
  >
    <span class="burger__line" />
    <span class="burger__line" />
  </button>
</template>

<script setup lang="ts">
const { isOpen } = defineProps<{ isOpen: boolean }>();
</script>

<style scoped>
.burger {
  --burger-line-height: 0.25rem;
  --burger-padding: 0.5rem;

  position: relative;
  padding: 0;
  width: 2.5rem;
  height: 100%;
  border: none;
  border-radius: 0.25rem;
  background-color: transparent;
  color: currentcolor;
  transition: background-color 0.3s;

  &:not(.burger_active):hover {
    background-color: var(--cl-gray);
  }

  @media (width >= 768px) {
    display: none;
  }
}

.burger__line {
  position: absolute;
  inset-inline: calc(var(--burger-padding) / 2);
  width: calc(100% - var(--burger-padding));
  height: var(--burger-line-height);
  border-radius: 0.25rem;
  background-color: currentcolor;
  transition:
    transform 0.2s,
    top 0.1s 0.1s,
    background-color 0.1s 0.1s;

  &:first-child {
    top: calc(50% - var(--burger-line-height) * 2);
  }

  &:last-child {
    top: calc(50% + var(--burger-line-height));
  }
}

.burger_active .burger__line {
  top: calc(50% - var(--burger-line-height) / 2);
  transition:
    top 0.1s,
    background-color 0.1s,
    transform 0.2s 0.1s;

  &:first-child {
    transform: rotate(45deg);
  }

  &:last-child {
    transform: rotate(-45deg);
  }
}
</style>
