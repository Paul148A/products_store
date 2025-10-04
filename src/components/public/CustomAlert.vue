<script setup>
import { useUIStore } from "../../stores/ui.store";
const ui = useUIStore();
</script>

<template>
    <v-snackbar v-model="ui.alert.show" :color="ui.alert.type" timeout="3000" class="alert">
        {{ ui.alert.message }}
    </v-snackbar>
</template>

<style scoped>
.alert {
  left: 85%;
  bottom: 85%;
  transform: translateX(-50%);
  z-index: 2000;
}
</style>
