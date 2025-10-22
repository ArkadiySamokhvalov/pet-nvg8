<!-- <template>
  <div class="accordion">
    <div v-for="(item, index) in items" :key="index" class="accordion-item">
      <div class="accordion-header" @click="toggleAccordion(index)">
        {{ item.title }}
      </div>
      <transition name="accordion-transition">
        <div
          v-show="isOpen[index]"
          ref="accordionContent"
          class="accordion-content"
        >
          {{ item.content }}
        </div>
      </transition>
    </div>
  </div>
</template>

<script >
export default {
  data() {
    return {
      items: [
        { title: "Item 1", content: "Content for item 1" },
        { title: "Item 2", content: "Content for item 2" },
        { title: "Item 3", content: "Content for item 3" },
      ],
      isOpen: Array(this.items.length).fill(false),
    };
  },
  methods: {
    toggleAccordion(index) {
      this.isOpen = this.isOpen.map((open, i) => {
        if (i === index) {
          return !open;
        }
        return false;
      });
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.accordionContent.forEach((content, index) => {
        content.style.height = content.scrollHeight + "px";
      });
    });
  },
  watch: {
    isOpen(newIsOpen) {
      this.$nextTick(() => {
        this.$refs.accordionContent.forEach((content, index) => {
          if (newIsOpen[index]) {
            content.style.height = content.scrollHeight + "px";
          } else {
            content.style.height = "0px";
          }
        });
      });
    },
  },
};
</script>

<style>
.accordion {
  max-width: 400px;
  margin: 0 auto;
}

.accordion-item {
  border: 1px solid #ccc;
  margin-bottom: 10px;
  padding: 10px;
}

.accordion-header {
  cursor: pointer;
  padding: 10px;
}

.accordion-content {
  padding: 10px;
  margin-top: 10px;
  overflow: hidden;
  transition: height 0.3s ease;
}

.accordion-transition-enter-active,
.accordion-transition-leave-active {
  transition: height 0.3s ease;
}

.accordion-transition-enter,
.accordion-transition-leave-to {
  height: 0px;
}
</style> -->
