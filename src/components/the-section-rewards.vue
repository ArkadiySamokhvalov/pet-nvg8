<template>
  <section class="section">
    <p class="subtitle">Rewards</p>
    <AppHeadline class="title" tag="h2">Sign up and start earning</AppHeadline>
    <p class="description">
      Become a Navigator by signing up to Data Quest and earn from the valuable
      data you create.
    </p>

    <div class="decor">
      <AppIcon class="icon" name="present" />
      <div class="points">
        <p class="text-headline-900">100</p>
        <p>points rewarded</p>
      </div>
      <AppButton class="button" href="/login">Sign Up now</AppButton>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.description {
  margin: 0 auto;
  margin-bottom: 2rem;
  max-width: 80%;
}

.decor {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem;
  width: 100%;
}

.icon {
  width: 116px;
  height: 133px;
}

.points {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  justify-content: center;
  border-radius: var(--border-rad-md);
  background-color: var(--cl-purple);
  color: var(--cl-black);
}

.text-headline-900 {
  line-height: 0.8;
  font-size: 5.5rem;
}

.button {
  padding: 1rem;
  width: 100%;
}
</style>
