<script setup>
import router from '../routes/routes'
import { useUIStore } from '../stores/ui.store'
const uiStore = useUIStore()

const handleLogout = () => {
  uiStore.setName('')
  localStorage.removeItem('token')
  router.push({ name: 'Login' })
}
</script>

<template>
  <v-app-bar app color="green lighten-1" dark>
    <v-btn icon @click="$emit('toggle-sidebar')">
      <v-icon>mdi-menu</v-icon>
    </v-btn>
    <v-app-bar-title>Mi Dashboard</v-app-bar-title>
    <v-spacer></v-spacer>
    <div class="mr-4">¡Hola! {{ uiStore.name }}</div>
    <v-btn text @click="handleLogout">Salir</v-btn>
  </v-app-bar>
</template>