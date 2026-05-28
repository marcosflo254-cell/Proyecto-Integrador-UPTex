<template>
  <div class="container mt-4">
    <header class="pb-3 mb-4 border-bottom">
      <h1 class="text-dark fs-2 fw-bold">🚀 Catálogo de Productos — UPTex</h1>
    </header>
    <ProductosList />
  </div>
</template>

<script>
import ProductosList from './components/ProductosList.vue'

export default {
  name: 'App',
  components: {
    ProductosList
  }
}
</script>

<style>
@import "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css";
body { background-color: #f8f9fa; }
</style>