<template>
  <router-link to="/carrito" class="nav-link position-relative d-inline-block text-decoration-none">
    <span class="fs-4">🛒</span>
    <span 
      v-if="totalItems > 0" 
      class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
    >
      {{ totalItems }}
    </span>
  </router-link>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const totalItems = ref(0)

onMounted(() => {
  // Lee directo del almacenamiento local del navegador para no romper nada
  const datos = JSON.parse(localStorage.getItem('carrito') || '[]')
  totalItems.value = datos.reduce((sum, item) => sum + (item.cantidad || 1), 0)
  
  // Escucha cambios por si se actualiza en otra pantalla
  window.addEventListener('storage', () => {
    const nuevosDatos = JSON.parse(localStorage.getItem('carrito') || '[]')
    totalItems.value = nuevosDatos.reduce((sum, item) => sum + (item.cantidad || 1), 0)
  })
})
</script>

<style scoped>
.badge {
  font-size: 0.75rem;
  padding: 0.35em 0.65em;
}
</style>