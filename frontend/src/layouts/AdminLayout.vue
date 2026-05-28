<template>
  <div class="row mt-3">
    <div class="col-md-3">
      <div class="list-group shadow-sm">
        <div class="list-group-item bg-dark text-white fw-bold border-dark">
          ⚙️ Admin: {{ auth.user?.name }}
        </div>
        <router-link to="/admin" class="list-group-item list-group-item-action" exact-active-class="active fw-bold">
          📊 Inicio de Gestión
        </router-link>
        <router-link to="/admin/productos" class="list-group-item list-group-item-action" exact-active-class="active fw-bold">
          📦 Control de Productos
        </router-link>
        <router-link to="/catalogo" class="list-group-item list-group-item-action bg-light">
          🌐 Ver Tienda Pública
        </router-link>
      </div>
    </div>
    
    <div class="col-md-9 border-start ps-4">
      <router-view></router-view>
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