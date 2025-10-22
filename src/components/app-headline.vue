<template>
  <component :is="tag" class="app-headline">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
const { tag = "h2" } = defineProps<{
  tag?: "h1" | "h2" | "h3" | "p";
}>();
</script>

<style scoped>
.app-headline {
  line-height: 0.9;
  font-weight: 700;
  font-family: var(--fnt-headline);
  letter-spacing: -0.04em;
}
</style>
