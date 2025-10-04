<script setup>
import { useUIStore } from "../../stores/ui.store";

const uiStore = useUIStore()
</script>
<template>
  <v-overlay
    v-model="uiStore.loading"
    class="d-flex align-center justify-center"
    persistent
  >
    <v-progress-circular
      indeterminate
      color="green"
      size="64"
    ></v-progress-circular>
  </v-overlay>
</template>

