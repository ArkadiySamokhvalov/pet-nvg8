<template>
  <div class="charapter">
    <div class="charapter__marker">
      <AppIcon class="charapter__pentagon" name="pentagon" aria-hidden="true" />
      <span class="charapter__number">
        {{ number }}
      </span>
    </div>

    <span class="charapter__title">
      <slot></slot>
    </span>
  </div>
</template>

<script setup lang="ts">
const { number, color } = defineProps<{ number: string; color: string }>();
</script>

<style scoped>
.charapter {
  display: flex;
  justify-content: center;
  align-items: center;
}

.charapter__title {
  padding: 0.5rem 0.625rem;
  border: 1px solid currentcolor;
  border-radius: 20px;
}

.charapter__marker {
  position: relative;
}

.charapter__pentagon {
  margin-right: 0.25rem;
  width: 2.5rem;
  height: 100%;
  fill: currentcolor;
}

.charapter__number {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-right: 0.5rem;
  width: 2.5rem;
  height: 100%;
  color: v-bind(color);
}
</style>
