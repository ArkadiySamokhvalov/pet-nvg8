<template>
  <section class="section">
    <div class="content">
      <AppIcon class="title" name="title-ai" />

      <p class="subtitle">Why is decentralized intelegence important?</p>

      <p class="text-headline-700">
        Valuable data for AI shoud not only be in the hands of a few large
        organizations. It's time for a shift, and decenntralazing data
        collection is the way forward.
      </p>

      <p class="text-headline-700">
        Navigate is decentralized data platform that will liberate your data,
        rewarding you and its community for helping build new and valuable
        datasets for AI.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.section {
  padding-inline: 1rem;
  text-align: left;
}

.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2rem;
  padding: 1rem;
  width: 100%;
  border-radius: var(--border-rad-md);
  background-color: var(--cl-white);
  color: var(--cl-black);
}

.title {
  margin-bottom: 3rem;
  fill: var(--cl-black);
}

.subtitle {
  max-width: 70%;
}

.text-headline-700 {
  line-height: 1.1;
  font-size: 24px;
}
</style>
