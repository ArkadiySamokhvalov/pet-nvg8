<template>
  <header ref="navigation" class="navigation">
    <Teleport to="body" v-if="isOpen">
      <div class="navigation__overlay"></div>
    </Teleport>

    <div :class="['navigation__wrap', { navigation__wrap_active: isOpen }]">
      <AppIcon class="navigation__tip" name="pentagon" aria-hidden="true" />

      <AppIcon class="navigation__logo" name="logo" aria-hidden="true" />

      <TheBurgerButton
        ref="burger"
        :isOpen="isOpen"
        :aria-label="isOpen ? 'Close main menu' : 'Open main menu'"
      />

      <div :class="['navigation__drop', { navigation__drop_active: isOpen }]">
        <TheSoundSwitch class="navigation__switch" aria-hidden="true" />

        <nav
          ref="menu"
          class="navigation__list"
          role="navigation"
          aria-label="Main menu"
        >
          <a
            v-for="link in navigationLinks"
            :key="'navigation-link-' + link.name"
            class="navigation__link"
            :href="link.href"
          >
            {{ link.name }}
          </a>
        </nav>
      </div>
    </div>

    <AppButton
      :class="['navigation__button', { navigation__button_active: isOpen }]"
      href="#signin"
      :outline="!isScrolled"
    >
      Launch Game
    </AppButton>
  </header>
</template>

<script setup lang="ts">
const navigationLinks = [
  { name: "Project", href: "0" },
  { name: "Navigators", href: "#navigators" },
  { name: "Rewards", href: "#rewards" },
  { name: "FAQ", href: "#faq" },
];

const isOpen = ref(false);
const isScrolled = ref(false);

const navigation = useTemplateRef<HTMLDivElement>("navigation");
const burger = useTemplateRef<HTMLButtonElement>("burger");
const menu = useTemplateRef<HTMLDivElement>("menu");
</script>

<style scoped>
.navigation {
  position: fixed;
  top: var(--sp-m);
  inset-inline: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  gap: 0.5em;
  font-weight: 700;
  container-type: inline-size;
  font-size: var(--fs--1);
}

.navigation__overlay {
  position: fixed;
  inset: 0;
  z-index: 1;
  background-color: var(--cl-black);
  transition: opacity 0.3s;
  opacity: 0.5;
}

.navigation__wrap {
  position: relative;
  display: flex;
  align-items: center;
  margin-right: 1.25em;
  padding: 0.25em;
  border: 1px solid var(--cl-gray);
  border-right: none;
  border-radius: 4px;
  background-color: var(--cl-dark-gray);
  color: var(--cl-white);
  transition: 0.3s;
}

.navigation__tip {
  position: absolute;
  left: 65.5%;
  z-index: -1;
  height: 100%;
  stroke: var(--cl-gray);
  stroke-width: 3px;
  fill: var(--cl-dark-gray);

  @media (width >= 48rem) {
    left: 90.5%;
  }
}

.navigation__logo {
  margin-right: 0.75em;
  width: 2.5em;
  border-radius: var(--border-rad-sm);
  background-color: var(--cl-orange);
  color: var(--cl-black);
  transition: 0.3s;
}

.navigation__drop {
  @media (width < 64rem) {
    position: absolute;
    top: 100%;
    left: -40%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 1em;
    transform: scale(0);
    transform-origin: top center;
    transition: transform 0.3s;
  }

  @media (width >= 64rem) {
    display: block;
    height: 100%;
  }
}

.navigation__switch {
  @media (width >= 64rem) {
    position: fixed;
    top: var(--sp-s);
    right: var(--sp-m);
  }
}

.navigation__list {
  @media (width >= 64rem) {
    display: flex;
    align-items: center;
    height: 100%;
  }
}

.navigation__link {
  display: flex;
  align-items: center;
  padding-inline: 0.625rem;
  height: 80%;
  border-radius: 20px;
  transition:
    background-color 0.3s,
    color 0.3s;
}

.navigation__link_active {
  background-color: var(--cl-gray);
}

.navigation__button {
  padding-inline: var(--sp-m);
  transition: 0.3s;
}

.navigation__drop_active {
  transform: scale(1);

  .navigation__list {
    margin-top: 1em;
    padding: 0.5em 0.25em;
    width: 9em;
    border: 1px solid var(--cl-gray);
    border-radius: 1.125em;
    background: var(--cl-black);
    color: var(--cl-white);
  }

  .navigation__link {
    display: block;
    padding-block: 0.375em;
    width: 100%;
    border-radius: 100px;
    text-align: center;
    font-weight: 700;
    font-size: 1.25rem;
    transition: var(--n-out) 0.5s;
  }

  .navigation__link_active {
    background-color: var(--cl-lime);
    color: var(--cl-black);
  }
}

.navigation__link:not(.navigation__link_active):hover {
  background-color: var(--cl-white);
  color: var(--cl-black);
}

.navigation__drop_active .navigation__link:not(.navigation__link_active):hover {
  background-color: var(--cl-orange);
}

.navigation__wrap_active {
  margin-right: 0;
  border: none;
  border-radius: 50%;
  background-color: var(--cl-orange);
  color: var(--cl-black);
  transform: scale(0.9);

  &::before {
    transform: rotate(-135deg) scale(0);
  }

  .navigation__logo {
    margin-right: 0;
    width: 0;
    height: 0;
  }
}

.navigation__button_active {
  transform: scale(0);
}
</style>
