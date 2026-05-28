<template>
  <div class="mt-4">
    <h2 class="fw-bold mb-3">📦 Catálogo de Productos</h2>
    
    <div class="mb-4">
      <input v-model="busqueda" type="text" class="form-control form-control-lg shadow-sm" placeholder="🔍 Buscar producto por nombre...">
    </div>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <div v-else class="row">
      <div class="col-md-4 mb-4" v-for="prod in productosFiltrados" :key="prod.id">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold text-dark">{{ prod.nombre }}</h5>
            <p class="card-text text-muted text-truncate">{{ prod.descripcion }}</p>
            <h6 class="mt-auto fw-bold text-success fs-5">${{ prod.precio }} MXN</h6>
            <router-link :to="'/catalogo/' + prod.id" class="btn btn-outline-primary btn-sm w-100 mt-3 fw-bold">
              Ver Detalles
            </router-link>
          </div>
        </div>
      </div>
      <div v-if="productosFiltrados.length === 0" class="text-center text-muted my-4">
        No se encontraron productos que coincidan con la búsqueda.
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

export default {
  setup() {
    const productos = ref([])
    const busqueda = ref('')
    const loading = ref(true)

    onMounted(async () => {
      try {
        // Carga desde la API pública de productos creados en la práctica 1
        const res = await axios.get('http://127.0.0.1:8000/api/productos')
        productos.value = res.data
      } catch (e) {
        console.error("Error al cargar productos")
      } finally {
        loading.value = false
      }
    })

    // Filtrado reactivo en memoria solicitado por rúbrica
    const productosFiltrados = computed(() => {
      return productos.value.filter(p =>
        p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
      )
    })

    return { productosFiltrados, busqueda, loading }
  }
}
</script>