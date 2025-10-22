export const store = reactive({
  isSoundOn: false,

  toggleSound() {
    this.isSoundOn = !this.isSoundOn
  },
})
