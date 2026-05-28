<template>
  <div class="card mt-4 shadow-sm">
    <div class="card-header bg-dark text-white fw-bold">🚀 Panel de Control Protegido</div>
    <div class="card-body">
      <h3 class="card-title">¡Bienvenido de vuelta, {{ auth.user?.name }}!</h3>
      <p class="card-text text-muted">Esta vista está resguardada por la validación de rutas de Vue Router y tokens Bearer de Sanctum.</p>
      <hr>
      <div class="bg-light p-3 rounded text-monospace border">
        <strong>Tu Token de Sesión (Guardado en LocalStorage):</strong>
        <p class="text-truncate text-success mt-1 mb-0 small">{{ auth.token }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '../stores/auth'

export default {
  setup() {
    const auth = useAuthStore()
    return { auth }
  }
}
</script>