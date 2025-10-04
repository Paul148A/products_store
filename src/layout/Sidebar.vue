<script>
</script>
<template>
  <v-navigation-drawer app permanent>
    <v-list>
      <v-list-item link @click="$router.push('/home')">
        <v-list-item-title>Home</v-list-item-title>
      </v-list-item>
      <v-list-item link @click="$router.push('/product-list')">
        <v-list-item-title>Productos</v-list-item-title>
      </v-list-item>
      <v-list-item link @click="$router.push('/product-form')">
        <v-list-item-title>Agregar producto</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>
