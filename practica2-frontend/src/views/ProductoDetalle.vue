<template>
  <div class="mt-4">
    <button @click="volver" class="btn btn-sm btn-secondary mb-3 fw-bold">⬅️ Volver al catálogo</button>
    
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <div v-else-if="producto" class="card shadow-sm border">
      <div class="card-header bg-primary text-white fw-bold fs-5">🔎 Detalle Técnico del Producto</div>
      <div class="card-body">
        <h2 class="card-title fw-bold">{{ producto.nombre }}</h2>
        <p class="card-text fs-5 text-muted mt-3">{{ producto.descripcion }}</p>
        <hr>
        <div class="row text-center mt-3">
          <div class="col-md-6 bg-light p-3 border-end">
            <span class="text-muted d-block">Precio al Público</span>
            <strong class="fs-3 text-success">${{ producto.precio }} MXN</strong>
          </div>
          <div class="col-md-6 bg-light p-3">
            <span class="text-muted d-block">Existencias en Almacén</span>
            <strong class="fs-3 text-dark">{{ producto.stock }} unidades</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

export default {
  props: ['id'], // Recibe el ID de la ruta dinámica automáticamente
  setup(props) {
    const producto = ref(null)
    const loading = ref(true)
    const router = useRouter()

    onMounted(async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/productos/${props.id}`)
        producto.value = res.data
      } catch (e) {
        console.error("Producto no localizado")
      } finally {
        loading.value = false
      }
    })

    const volver = () => router.back() // Uso del historial de navegación

    return { producto, loading, volver }
  }
}
</script>