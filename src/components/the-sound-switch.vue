<template>
  <label class="switch" for="toggle" role="switch">
    <input
      class="switch__input"
      type="checkbox"
      id="toggle"
      name="toggle"
      @change="store.toggleSound"
    />
    <span class="switch__slider">
      <span class="switch__text">On</span>
      <span class="switch__text">Off</span>
    </span>
    <span class="switch__puck">
      <AppIcon class="switch__icon" name="sound-on" />
      <AppIcon class="switch__icon" name="sound-off" />
    </span>
  </label>
</template>

<script setup lang="ts">
import { store } from "../store";
</script>

<style scoped>
.switch {
  --sw-height: calc(2.5em + 0.5rem + 2px);
  --sw-block-offset: 0.25em;
  --sw-inline-offset: 0.25em;
  --sw-slider-height: calc(var(--sw-height) - var(--sw-block-offset) * 2);

  position: relative;
  display: inline-block;
  width: 6.25em;
  height: var(--sw-height);
  cursor: pointer;
}

.switch__input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch__slider {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  border: 1px solid var(--cl-gray);
  border-radius: 40px;
  background-color: var(--cl-black);

  /* transition: 0.3s; */
}

.switch__text {
  color: var(--cl-white);

  &:first-child {
    display: none;
    margin-right: 1em;
  }

  &:last-child {
    margin-left: 1em;
  }
}

.switch__puck {
  position: absolute;
  right: var(--sw-inline-offset);
  bottom: var(--sw-block-offset);
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1;
  width: var(--sw-slider-height);
  border-radius: 50%;
  background-color: var(--cl-orange);
  transition:
    background-color 0.3s,
    right 0.3s;
}

.switch__icon {
  width: 1em;

  &:first-child {
    display: none;
  }
}

.switch__input:checked ~ .switch__puck {
  right: calc(100% - var(--sw-slider-height) - var(--sw-inline-offset));
  background-color: var(--cl-purple);

  .switch__icon {
    &:first-child {
      display: inline-block;
    }

    &:last-child {
      display: none;
    }
  }
}

.switch__input:checked ~ .switch__slider {
  justify-content: flex-end;

  .switch__text {
    &:first-child {
      display: inline-block;
    }

    &:last-child {
      display: none;
    }
  }
}

.switch:hover {
  .switch__slider {
    border-color: var(--cl-lime);
  }
}
</style>
