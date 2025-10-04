<script setup>
import { ref } from 'vue'
import Navbar from './Navbar.vue'
import Sidebar from './Sidebar.vue'
import Footer from './Footer.vue'
import { RouterView } from 'vue-router'

const drawer = ref(false)
</script>

<template>
    <v-app>
        <Navbar @toggle-sidebar="drawer = !drawer"/>
        <RouterView />
        <Sidebar v-model="drawer"/>
        <Footer />
    </v-app>
</template>
