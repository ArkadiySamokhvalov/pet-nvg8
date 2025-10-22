<template>
  <section class="section hero">
    <div ref="main" class="hero__main">
      <AppHeadline class="hero__title" tag="h1">
        Your data runs
        <br />
        the world
      </AppHeadline>

      <p class="hero__description">Start earning from it today.</p>

      <AppButton class="hero__button" href="#download">
        <AppIcon class="hero__button-icon" name="chrome" />
        Download Rewards Extension
      </AppButton>
    </div>

    <div ref="icons" class="hero__icons">
      <AppIcon class="hero__icon" name="songs" />
      <AppIcon class="hero__icon" name="movies" />
      <AppIcon class="hero__icon" name="games" />
      <AppIcon class="hero__icon" name="bag" />
      <AppIcon class="hero__icon" name="shirt" />
    </div>
  </section>
</template>

<script setup lang="ts">
const { width } = useWindowSize();

const main = useTemplateRef<HTMLElement>("main");
const icons = useTemplateRef<HTMLElement>("icons");

function updateHeroLayout() {
  if (width.value >= 540 && main.value && icons.value) {
    main.value!.style.flexGrow = "0";
    icons.value!.style.height = `calc(100% - ${main.value!.offsetHeight}px - 2rem - 10%)`;
    main.value!.style.flexGrow = "1";
  } else {
    icons.value!.style.height = "auto";
  }
}

onMounted(updateHeroLayout);

watch(width, updateHeroLayout);
</script>

<style scoped>
.hero {
  padding-top: 0;
}

.hero__main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 1em;
  padding-top: calc(var(--fs-0) * 5 + var(--sp-s));

  @media (width < 48rem) {
    flex-grow: 1;
  }
}

.hero__title {
  font-size: var(--fs-5);
}

.hero__description {
  margin-top: var(--sp-xs);
  margin-bottom: var(--sp-s);
}

.hero__button {
  margin-inline: auto;
  padding: var(--sp-2xs) var(--sp-xs);
  font-weight: 500;
}

.hero__button-icon {
  margin-right: 0.5em;
  width: 2em;
  height: 2em;
}

.hero__icons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  overflow: hidden;

  @media (width >= 64rem) and (orientation: landscape) {
    flex-wrap: nowrap;
  }
}

.hero__icon {
  max-width: 50%;
  height: 50%;

  @media (width >= 64rem) and (orientation: landscape) {
    max-width: 100%;
    height: 100%;
  }
}

.hero__icon:last-child {
  display: none;

  @media (width >= 64rem) and (orientation: landscape) {
    display: block;
  }
}

.hero__icon:nth-child(3) {
  margin-right: -0.5%;
}
</style>
