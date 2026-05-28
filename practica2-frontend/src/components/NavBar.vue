<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3 shadow-sm">
    <div class="container-fluid">
      <router-link to="/" class="navbar-brand fw-bold text-primary">🗺️ SPA VueRouter</router-link>
      
      <div class="navbar-nav me-auto mb-2 mb-lg-0 d-flex flex-row">
        <router-link to="/" class="nav-link me-3" active-class="text-white fw-bold">Inicio</router-link>
        <router-link to="/catalogo" class="nav-link me-3" active-class="text-white fw-bold">Catálogo</router-link>
      </div>

      <div class="ms-auto d-flex align-items-center">
        <template v-if="auth.isAuthenticated">
          <router-link to="/admin" class="btn btn-sm btn-outline-primary me-2 fw-bold text-white">⚙️ Panel</router-link>
          <span class="text-white me-3 bg-secondary px-2 py-1 rounded small">👤 {{ auth.user?.name }}</span>
          <button @click="handleLogout" class="btn btn-sm btn-danger fw-bold">Salir</button>
        </template>
        <template v-else>
          <router-link to="/login" class="btn btn-sm btn-primary fw-bold text-white me-2">Iniciar Sesión</router-link>
          <router-link to="/register" class="btn btn-sm btn-success fw-bold text-white">Regístrate</router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const auth = useAuthStore()
    const router = useRouter()

    const handleLogout = async () => {
      await auth.logout()
      router.push('/login')
    }
    return { auth, handleLogout }
  }
}
</script>