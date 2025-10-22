<template>
  <section class="section">
    <div class="section__top">
      <AppCharapter number="2" color="var(--cl-purple)" class="charapter">
        Your Navigator
      </AppCharapter>

      <AppHeadline class="title" tag="h2">
        Your Data Quest Partner
      </AppHeadline>

      <p class="description">
        Your Navigator is the gateway to the Data Quest app, a gamified platform
        that rewards you for each and every data contribution.
      </p>
    </div>

    <div class="section__middle">
      <p class="re-title">Your Navigator</p>
      <p class="text-headline-700">
        Sharing data shouldn't come at the cost of your privacy. Navigators are
        the guardians of your data, shielding your personally identifable
        information and giving you control of what you share in Data Quest.
      </p>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: 0;
  background-color: var(--cl-purple);
  color: var(--cl-black);
}

.section__top,
.section__middle {
  padding: 2rem;
  height: 100svh;
}

.charapter,
.title,
.re-title {
  margin-bottom: 2rem;
}

.description {
  margin-inline: auto;
  max-width: 100%;
}

.section__middle {
  text-align: left;
}

.description {
  margin-inline: auto;
  max-width: 70%;
}

.text-headline-700 {
  font-size: 1.25rem;
}
</style>
