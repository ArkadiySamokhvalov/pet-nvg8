<template>
  <section class="section">
    <div class="section__content">
      <div class="section__top">
        <AppCharapter number="1" color="var(--cl-orange)" class="charapter">
          Introduction
        </AppCharapter>

        <AppHeadline class="title" tag="h2"> Meet the Navigators </AppHeadline>

        <p class="description">
          Empowered digital avatars designed to represent you.
        </p>
      </div>

      <div class="section__bottom">
        <p class="re-title">Meet the Navigators</p>
        <p class="text-headline-700">
          They reflect your data habits and lifestyle, making your Navigate
          journey unique to you.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.section {
  padding-bottom: 0;
  padding-inline: 0;
}

.section__content {
  background-color: var(--cl-orange);
  color: var(--cl-black);
}

.section__top,
.section__bottom {
  padding: 2rem;
  height: 100svh;
}

.section__bottom {
  text-align: left;
}

.charapter {
  margin-bottom: 1.5rem;
}

.title,
.re-title {
  margin-bottom: 2rem;
}

.description {
  margin-inline: auto;
  max-width: 70%;
}

.text-headline-700 {
  font-size: var(--fs-1);
}
</style>
