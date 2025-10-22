<template>
  <a class="arrow-link" :href="href">
    <span class="pentagon">
      <AppIcon class="pentagon__bg" name="pentagon" />
      <AppIcon class="pentagon__icon" :name="icon" />
    </span>

    <span class="arrow">
      <slot></slot>
    </span>

    <span class="circle">
      <AppIcon class="circle__icon" :name="icon" />
    </span>
  </a>
</template>

<script setup lang="ts">
const { icon, href } = defineProps<{
  href: string;
  icon: string;
}>();
</script>

<style scoped>
.arrow-link {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.arrow {
  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  height: 100%;
  border-radius: var(--border-rad-lg);
  background-color: var(--cl-black);
  color: var(--cl-white);
  text-align: center;
}

.pentagon {
  position: relative;
  display: inline-block;
  aspect-ratio: 1;
  height: 100%;
  transform: scale(1);
  transition:
    transform 0.3s ease-in-out,
    height 0.3s ease-in-out;
}

.pentagon__bg {
  fill: var(--cl-yellow);
}

.pentagon__icon {
  position: absolute;
  top: 45%;
  left: 40%;
  width: 60%;
  color: var(--cl-black);
  transform: translate(-50%, -50%);
}

.circle {
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1;
  height: 0;
  border: 1px solid var(--cl-black);
  border-radius: 50%;
  background-color: var(--cl-yellow);
  transform: scale(0);
  transition:
    transform 0.3s ease-in-out,
    height 0.3s ease-in-out;
}

.circle__icon {
  width: 60%;
}

.arrow-link:hover {
  .pentagon {
    height: 0;
    transform: scale(0);
  }

  .circle {
    height: 100%;
    transform: scale(1);
  }
}
</style>
