<script setup>
import { ref } from 'vue'
import { AuthService } from '../../services/auth/auth.service'
import { useUIStore } from '../../stores/ui.store'
import router from '../../routes/routes'
import { CoreService } from '../../services/core/core.service'

const username = ref('')
const password = ref('')
const form = ref(null)

const rules = {
  required: (value) => !!value || 'Complete este campo',
}

const uiStore = useUIStore()

const handleLogin = async () => {
  uiStore.showLoader()
  
  const credentials = {
    username: username.value,
    password: password.value,
  }

  const response = await AuthService.login(credentials)

  if (!response.data || response.status !== 200) {
    uiStore.showAlert('Error de autenticación. Verifique sus credenciales.', 'error')
    username.value = ''
    password.value = ''
    uiStore.hideLoader()
    return
  }

  username.value = ''
  password.value = ''

  uiStore.setName(response.data.firstName)
  router.push({ name: 'Home' })
  uiStore.hideLoader()
}
</script>

<template>
  <v-container fluid class="login-container d-flex justify-center align-center">
    <v-card class="pa-8 login-card" elevation="10">
      <v-card-title class="text-h5 text-center text-green">Sistema de gestión de productos</v-card-title>
      <img src="/gestión.png" alt="" width="500" class="mx-auto mb-4" />
      <v-form v-model="isValid" ref="form" @submit.prevent="handleLogin" class="form">
        <v-text-field v-model="username" label="Usuario" :rules="[rules.required]" clearable />

        <v-text-field v-model="password" label="Contraseña" :rules="[rules.required]" type="password" clearable />

        <v-btn :disabled="!isValid" type="submit" color="green lighten-1" block class="mt-4 text-white">
          Ingresar
        </v-btn>
      </v-form>

      <v-alert v-if="errorMessage" type="error" class="mt-4" border="start">
        {{ errorMessage }}
      </v-alert>
    </v-card>
  </v-container>
</template>

<style scoped>
.login-container {
  height: 100vh;
  background: linear-gradient(135deg, #a8e6cf, #ffffff);
}

.form {
  display: flex;
  flex-direction: column;
}

.login-card {
  max-width: 550px;
  width: 100%;
  border-radius: 16px;
  background-color: #ffffff;
}

.text-green {
  color: #4CAF50;
}
</style>

<style></style>
