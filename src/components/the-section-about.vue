<template>
  <section class="section about">
    <AppHeadline class="about__text" tag="p">
      <AppIcon class="about__icon" name="diamond" />
      <span class="about__highlight">Your data</span> is taken by companies and
      used to train the next wave of AI models and build the world's top
      products and services. Yet it often happens without any earnings being
      distributed back to you.
    </AppHeadline>

    <AppHeadline class="about__text" tag="p">
      <span class="about__new-line">It's time for a change.</span>
      With
      <AppIcon class="about__navigate" name="navigate" />
      you join a decentralized intelligence platform that puts the power back in
      your hands and rewards you for the data you contribute.
    </AppHeadline>
  </section>
</template>

<style scoped>
.about {
  justify-content: center;
  gap: var(--sp-2xl);
  margin-inline: auto;
  padding-bottom: var(--sp-2xl);
  max-width: max(80%, 36rem);
  height: auto;
  min-height: 100svh;
  text-align: left;

  @media (width >= 64rem) and (orientation: landscape) {
    max-width: max(55%, 48rem);
  }
}

.about__icon {
  position: relative;
  top: 0.25em;
  display: inline-block;
  margin-right: 0.25em;
  aspect-ratio: 1;
  height: calc(var(--fs-2) + 0.25em);
}

.about__text {
  line-height: 1.1;
  font-weight: 700;
  font-size: var(--fs-2);
}

.about__highlight {
  position: relative;
  display: inline-block;
  margin-right: 0.25em;
  color: var(--cl-black);

  &::before {
    position: absolute;
    inset: -15% -2% 15%;
    z-index: -1;
    border-radius: var(--border-rad-sm);
    background-color: var(--cl-purple);
    content: "";
  }
}

.about__new-line {
  display: block;
  line-height: 0.6;
}

.about__navigate {
  position: relative;
  top: 0.25em;
  display: inline-block;
  margin-left: 0.1em;
  height: calc(var(--fs-2) + 0.5rem);
}
</style>
