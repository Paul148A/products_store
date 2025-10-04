<script setup>
import { RouterView } from 'vue-router'
import Loader from './components/public/Loader.vue'
import CustomAlert from './components/public/CustomAlert.vue'
</script>

<template>
  <RouterView />
  <Loader />
  <CustomAlert />
</template>

<style scoped>
html, body, #app {
  height: 100%;
  margin: 0;
  width: 100%;
}
</style>
