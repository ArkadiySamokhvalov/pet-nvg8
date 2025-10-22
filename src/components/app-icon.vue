<template>
  <component :is="dynamicComponent" />
</template>

<script setup lang="ts">
const { name } = defineProps<{
  name: string;
}>();

const dynamicComponent = computed(() =>
  defineAsyncComponent(() => import(`./icons/icon-${name}.vue`))
);
</script>
