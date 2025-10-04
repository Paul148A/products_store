import { defineStore } from "pinia";

export const useUIStore = defineStore("ui", {
  state: () => ({
    loading: false,
    alert: {
      show: false,
      message: "",
      type: "info",
    },
    name: ""
  }),
  actions: {
    showLoader() {
      this.loading = true;
    },
    hideLoader() {
      this.loading = false;
    },

    showAlert(message, type) {
      this.alert = { show: true, message, type };
    },
    hideAlert() {
      this.alert.show = false;
    },
    setName(name) {
      this.name = name;
    }
  },
});
