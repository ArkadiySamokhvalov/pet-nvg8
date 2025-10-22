<template>
  <footer class="footer">
    <div class="footer__content">
      <div class="footer__col footer__col_first">
        <div class="decor">
          <div class="decor__full"></div>
        </div>

        <AppIcon class="icon" name="nvg8" />
      </div>

      <div class="footer__col">
        <div class="launch">
          <AppHeadline class="launch__headline" tag="p">
            Sign up to earn from your data.
          </AppHeadline>
          <p class="launch__description">
            Join the community of Navigators reshaping data collection and
            earning from their valuable data.
          </p>
          <ArrowLink class="launch__button" href="/login" icon="user">
            Launch Data Quest
          </ArrowLink>
        </div>

        <div class="socials">
          <AppButton
            class="socials__link"
            variant="secondary"
            outline
            href="#discord"
          >
            Discord
          </AppButton>

          <AppButton
            class="socials__link"
            variant="secondary"
            outline
            href="#x"
          >
            X
          </AppButton>

          <AppButton
            class="socials__link"
            variant="secondary"
            outline
            href="#farcaster"
          >
            Farcaster
          </AppButton>
        </div>

        <div class="menu">
          <nav aria-label="Footer navigation">
            <ul class="menu__nav menu__list">
              <li class="menu__col" role="none">
                <span class="menu__head" aria-hidden="true">Experience</span>

                <ul class="menu__list" role="none">
                  <li role="none">
                    <a class="menu__link" href="/#data-quest">
                      Data Quest App
                    </a>
                  </li>
                  <li role="none">
                    <a class="menu__link" href="/#get-in-touch">
                      Get In Touch
                    </a>
                  </li>
                </ul>
              </li>

              <li class="menu__col" role="none">
                <span class="menu__head" aria-hidden="true">Explore</span>

                <ul class="menu__list" role="none">
                  <li role="none">
                    <a class="menu__link" href="/#visit-our-docs">
                      Visit Our Docs
                    </a>
                  </li>
                  <li role="none">
                    <a class="menu__link" href="/#our-blog"> Our Blog </a>
                  </li>
                </ul>
              </li>

              <li class="menu__col" role="none">
                <span class="menu__head"></span>

                <ul class="menu__list" role="none">
                  <li role="none">
                    <a class="menu__link" href="/#privacy-policy">
                      Privacy Policy
                    </a>
                  </li>
                  <li role="none">
                    <a class="menu__link" href="/#terms-of-service">
                      Terms of Service
                    </a>
                  </li>
                  <li class="menu__head" aria-hidden="true">
                    &copy; Navigate 2024-{{ currentYear }}
                  </li>
                </ul>
              </li>
            </ul>
          </nav>

          <p class="menu__copy">&copy; Navigate 2024-{{ currentYear }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<style scoped>
.footer {
  min-height: 100svh;
  height: auto;
  background-color: var(--cl-white);
  padding: calc(var(--fs-0) * 5 + var(--sp-s)) var(--sp-m) var(--sp-s);

  /* @media (width >= 90rem) and (orientation: landscape) {
    height: 100svh;
  } */
}

.footer__content {
  display: flex;
  gap: var(--sp-s);
  color: var(--cl-black);

  @media (width >= 90rem) and (orientation: landscape) {
    flex-direction: row;

    max-width: 90%;
    margin-inline: auto;
  }
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: var(--sp-s);

  @media (width >= 90rem) and (orientation: landscape) {
    flex-basis: calc(50% - var(--sp-s) / 2);
    max-width: calc(50% - var(--sp-s) / 2);
  }
}

.footer__col_first {
  @media (width < 90rem) {
    order: 2;
  }
}

.decor,
.launch,
.menu {
  border: 1px solid var(--cl-black);
}

.launch,
.menu {
  padding: 1.5em 1em;
}

.decor {
  /* max-height: 50svh; */
  position: relative;
  background-color: var(--cl-green);
  border-radius: var(--border-rad-lg);
  overflow: hidden;
}

.decor__full {
  aspect-ratio: 1;
  background-image: url("/img/footer.webp");
  background-position: 32% 15%;
  background-size: 150%;
  background-repeat: no-repeat;
}

.launch {
  border-radius: var(--border-rad-md);
  background-color: var(--cl-purple);
  text-align: left;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.launch__headline {
  font-size: clamp(2.8125rem, 1.8265rem + 4.2071vw, 6.875rem);
  max-width: calc(clamp(2.8125rem, 1.8265rem + 4.2071vw, 6.875rem) * 4.4);
}

.launch__description {
  max-width: calc(var(--fs-0) * 16);
  margin-block: 2em;
  flex-grow: 1;
}

.launch__button {
  width: 100%;
  font-weight: bold;
  font-size: clamp(1.125rem, 0.943rem + 0.7767vw, 1.875rem);
  height: clamp(2.8125rem, 1.8265rem + 4.2071vw, 6.875rem);
}

.socials {
  display: flex;
  justify-content: center;
  gap: 0.25em;
}

.socials__link {
  flex-grow: 1;
  padding: 1em;
}

.menu {
  border-radius: var(--border-rad-lg);
  background-color: var(--cl-purple-300);
}

.menu__nav {
  display: flex;
  text-align: left;

  @media (width < 48rem) {
    flex-wrap: wrap;
    row-gap: 1em;
  }

  @media (width >= 48rem) {
    flex-wrap: wrap;
    justify-content: space-between;
  }
}

.menu__col {
  display: flex;

  @media (width < 48rem) {
    width: 100%;
  }

  @media (width >= 48rem) {
    flex-direction: column;
  }
}

.menu__list {
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
}

.menu__head,
.menu__copy {
  color: var(--cl-gray);
  font-weight: 400;
  font-size: var(--fs--2);
}

.menu__copy {
  display: none;

  @media (width >= 48rem) {
    display: block;
    width: 100%;
    text-align: center;
    margin-top: 1em;
  }
}

.menu__head {
  display: block;

  @media (width >= 48rem) {
    margin-bottom: 1em;
    height: var(--fs--2);

    &:last-child {
      display: none;
    }
  }
}

.menu__head,
.menu__list {
  @media (width < 48rem) {
    flex-basis: 50%;
    max-width: 50%;
  }
}

.menu__link {
  position: relative;
  display: block;
  line-height: 1.5;

  &::before {
    position: absolute;
    top: 100%;
    content: "";
    width: 0%;
    height: 2px;
    background-color: var(--cl-black);
    display: block;
    transition: width 0.3s var(--n-in-out);
  }

  &:hover::before {
    width: 100%;
  }
}
</style>
