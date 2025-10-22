<template>
  <section class="section faq">
    <div class="faq__content">
      <p class="faq__subtitle">You ask, we answer</p>

      <AppHeadline class="faq__title" tag="h2"
        >Most Common Questions</AppHeadline
      >

      <FaqAccordion
        v-for="item in faqMainItems"
        :key="'faq-main-' + item.id"
        :id="item.id"
        class="faq__item"
        :question="item.question"
        :answers="item.answer"
        open
      />

      <p class="faq__subtitle">Also asked</p>

      <FaqAccordion
        v-for="item in faqExtraItems"
        :key="'faq-extra-' + item.id"
        class="faq__item faq__extra-item"
        :id="item.id"
        :question="item.question"
        :answers="item.answer"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
const faqMainItems = [
  {
    id: v4(),
    question: "What is Navigate?",
    answer: [
      "<p>Navigate is the first Web3-native big data platform gamifying and decentralizing the collection of training data. Its mission is to build a decentralized intelligence platform that enables individuals to earn from the valuable data they generate everyday.</p>",
    ],
  },
  {
    id: v4(),

    question: "What problem does Navigate solve?",
    answer: [
      "<p>The future of AI hinges on two simple variables: compute and data. But there's a problem. We are rapidly exhausting our stockpile of publicly available training data, and we do not have a reliable and equitable way of sourcing this data from scratch.</p>",
      "<p>Navigate's is changing this by building a platform that creates and augments datasets for training and tuning AI models.</p>",
    ],
  },
  {
    id: v4(),

    question: "How does Navigate solve this problem?",
    answer: [
      "<p>Tackling these challenges requires a radically new platform. A platform that is owned, powered, and governed by its community. One that can frictionlessly coordinate the actions of millions of individuals through programmable incentives. And a platform that transforms data collection into a fun, engaging, and global phenomenon.</p>",
      "<p>To execute on this vision, we are releasing Data Quest, an application that gamifies the collection of data by rewarding users for actively contributing high-value training data through quests and passively contributing data streams through connections.</p>",
    ],
  },
  {
    id: v4(),

    question:
      "Is my personal data shared though the extension when linked to retail connections?",
    answer: [
      "<p>Navigate focuses on monetizing the data you contribute. Transparency is very important when it comes to building trust within our community of contributors.</p>",
      "<p> Today, Navigate Rewards collects the following retail information where available:</p><br/><ul><li>Product Name</li><li>Product Type</li><li>Order Status</li><li>Order Placed Date</li><li>Order Total</li><li>Seller Name</li><li>Shipment City and Zip/Postal Code</li></ul><br/><p>No additional data is contributed.</p>",
    ],
  },
];

const faqExtraItems = [
  {
    id: v4(),

    question: "Why the focus on data?",
    answer: [
      "<p>In the world of AI, data is everything. Scaling laws suggest that models will continue to improve as compute and data increase in tandem. Yet, we stand at the brink of a new challenge. By 2026, the reservoir of accessible, top-tier text data is projected to run dry. The race for data has never been more critical. As conventional sources dwindle and media platforms lock down their assets, the quest for fresh, quality data leads many to centralized digital labor platforms. But these platforms face intransigent challenges: from data quality issues to concerns about working conditions and reliability.</p>",
      "<p>It's time for a shift—a move towards a more sustainable, ethical, and efficient data-sourcing strategy that powers the new era of AI innovation.</p>",
    ],
  },
  {
    id: v4(),

    question: "What is Data Quest?",
    answer: [
      "<p>Data Quest is Navigate's application that gamifies the collection and labeling of data. With the Data Quest game, users are rewarded for: <br/><br/> 1) actively contributing high-value training data through quests and<br/><br/> 2) passively contributing data streams through data connections.</p>",
    ],
  },
  {
    id: v4(),

    question: "What type of data does Navigate collect?",
    answer: [
      "<p>The Data Quest game is built to collect and augment many types of datasets. These include datasets generated from active data contributions (such as data labeling pre-selected datasets) to datasets from apps you chose to connect to Data Quest (such as Amazon to share your order history or Spotify to share your listening history). But with Navigate, you're in control and chose to contribute only what you want to.</p>",
    ],
  },
  {
    id: v4(),

    question: "Who buys the data?",
    answer: [
      "<p>Requests for data can be from AI organizations who are building cutting edge LLMs, computer vision models, AI-enabled search products, autonomous vehicles and robotics. There are also significant opportunities for our community to contribute to other large industries with pressing data problems (i.e., advertisers, consumer intelligence companies, etc.).</p>",
    ],
  },
  {
    id: v4(),

    question: "What will I earn?",
    answer: [
      "<p>Navigators earn points for each and every contribution to the platform. Points will play a big role in the Navigate ecosystem, so stay tuned!</p>",
    ],
  },
  {
    id: v4(),

    question: "How does Navigate handle data privacy?",
    answer: [
      "<p>We are building Navigate with a privacy-first mentality. Whether you are sharing personal insights or labeling datasets – all data will be anonymized and encrypted according to data security best practices. </p>",
    ],
  },
  {
    id: v4(),

    question: "Where do I sign up?",
    answer: [
      "<p>Visit nvg8.io to create an account, start playing Data Quest and earn!</p>",
    ],
  },
];
</script>

<style scoped>
.faq {
  min-height: 100svh;
  height: auto;
  background-color: var(--cl-orange);
  color: var(--cl-black);
}

.faq__content {
  padding-top: var(--sp-l);
}

.faq__subtitle {
  margin-bottom: var(--sp-m);
}

.faq__title {
  font-size: var(--fs-4);
  margin-bottom: var(--sp-2xl);
  max-width: max(48rem, 60%);
  margin-inline: auto;
}

.accordion_open {
  margin-bottom: var(--sp-m);
}

.faq__item {
  max-width: max(48rem, 45%);
  margin-inline: auto;
}

.faq__extra-item:not(.accordion_open) {
  margin-bottom: var(--sp-xs);
}
</style>
