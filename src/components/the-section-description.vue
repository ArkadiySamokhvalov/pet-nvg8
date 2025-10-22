<template>
  <section class="section description">
    <div class="description__fact">
      <p>Here's a fun fact:</p>
      <p>Today, you are the product</p>
    </div>

    <AppHeadline class="description__text" tag="p">
      Your <AppIcon class="description__icon" name="songs" /> favorite songs.
      <br />
      That <AppIcon class="description__icon" name="movies" /> must-see movie.
      <br />
      Your <AppIcon class="description__icon" name="games" /> top interests and
      <br />
      all <AppIcon class="description__icon" name="bag" /> your shopping
      <AppIcon class="description__icon" name="shirt" />
      habits.
    </AppHeadline>
  </section>
</template>

<style scoped>
.description {
  background-color: var(--cl-white);
  color: var(--cl-black);

  @media (width < 64rem) {
    justify-content: space-evenly;
  }
}

.description__fact {
  margin-bottom: 1em;
}

.description__text {
  /* max-width: max(33.75rem, 70%); */
  margin-inline: auto;
  font-size: var(--fs-3);
  /* line-height: 1; */
}

.description__icon {
  position: relative;
  top: 0.2em;
  display: inline-block;
  aspect-ratio: 1;
  height: var(--fs-3);
}

.description__icon + .description__icon {
  margin-left: 0.1em;
}
</style>
