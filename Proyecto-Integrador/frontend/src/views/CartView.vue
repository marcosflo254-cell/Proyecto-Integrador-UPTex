<template>
  <div class="container my-5">
    <h2 class="mb-4 text-dark fw-bold">🛒 Mi Carrito de Compras</h2>

    <!-- Estado: Carrito Vacío -->
    <div v-if="items.length === 0" class="text-center p-5 bg-light rounded shadow-sm">
      <p class="fs-4 text-muted">Tu carrito está vacío actualmente.</p>
      <router-link to="/catalogo" class="btn btn-primary btn-lg mt-3">
        Volver al Catálogo
      </router-link>
    </div>

    <!-- Estado: Tabla con productos -->
    <div v-else class="row g-4">
      <div class="col-12 col-lg-8">
        <div class="card shadow-sm border-0 p-3">
          <div class="table-responsive">
            <table class="table align-middle">
              <thead class="table-light">
                <tr>
                  <th>Producto</th>
                  <th class="text-center">Precio</th>
                  <th class="text-center">Cantidad</th>
                  <th class="text-end">Subtotal</th>
                  <th class="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in items" :key="item.id">
                  <td>
                    <span class="fw-bold text-dark d-block">{{ item.nombre }}</span>
                  </td>
                  <td class="text-center">${{ item.precio }}</td>
                  <td class="text-center">
                    <div class="input-group input-group-sm justify-content-center m-auto" style="max-width: 100px;">
                      <button @click="modificarCantidad(item.id, -1)" class="btn btn-outline-secondary" type="button">-</button>
                      <input 
                        type="number" 
                        class="form-control text-center text-dark bg-light fw-bold" 
                        :value="item.cantidad"
                        readonly
                      />
                      <button @click="modificarCantidad(item.id, 1)" class="btn btn-outline-secondary" type="button">+</button>
                    </div>
                  </td>
                  <td class="text-end fw-bold text-success">
                    ${{ (item.precio * item.cantidad) }}
                  </td>
                  <td class="text-center">
                    <button @click="eliminarProducto(item.id)" class="btn btn-sm btn-outline-danger" title="Eliminar del carrito">
                      &times;
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Panel Lateral de Resumen -->
      <div class="col-12 col-lg-4">
        <div class="card shadow-sm border-0 bg-light p-4">
          <h4 class="fw-bold text-dark mb-4">Resumen de Compra</h4>
          <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
            <span class="text-muted">Productos totales:</span>
            <span class="fw-bold text-dark">{{ totalItems }} piezas</span>
          </div>
          <div class="d-flex justify-content-between mb-4">
            <span class="fs-5 text-dark fw-bold">Total General:</span>
            <span class="fs-5 fw-bold text-success">${{ totalPrecio }}</span>
          </div>

          <div class="d-grid gap-2">
            <!-- Botón de checkout con spinner opcional -->
            <button @click="procesarCompra" :disabled="procesando" class="btn btn-success btn-block py-2 fw-bold shadow-sm">
              <span v-if="procesando" class="spinner-border spinner-border-sm me-2"></span>
              {{ procesando ? 'Procesando...' : 'Finalizar Compra y Pagar' }}
            </button>
            <button @click="confirmarVaciar" class="btn btn-outline-danger btn-sm mt-2">
              Vaciar Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const items = ref([])
const procesando = ref(false)

const cargarCarrito = () => {
  items.value = JSON.parse(localStorage.getItem('carrito') || '[]')
}

const guardarCarrito = () => {
  localStorage.setItem('carrito', JSON.stringify(items.value))
  window.dispatchEvent(new Event('storage'))
}

const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.cantidad, 0))
const totalPrecio = computed(() => items.value.reduce((sum, item) => sum + (item.precio * item.cantidad), 0))

const modificarCantidad = (id, cambio) => {
  const producto = items.value.find(i => i.id === id)
  if (producto) {
    producto.cantidad += cambio
    if (producto.cantidad <= 0) {
      eliminarProducto(id)
    } else {
      guardarCarrito()
    }
  }
}

const eliminarProducto = (id) => {
  items.value = items.value.filter(item => item.id !== id)
  guardarCarrito()
}

const confirmarVaciar = () => {
  if (confirm('¿Estás seguro de que deseas quitar todos los productos?')) {
    items.value = []
    guardarCarrito()
  }
}

// 🚀 CONEXIÓN CON LARAVEL (PRÁCTICA 5)
const procesarCompra = async () => {
  procesando.value = true
  try {
    // Mandamos el arreglo de productos a la API de Laravel
    const respuesta = await axios.post('http://localhost:8000/api/pedidos', {
      productos: items.value
    })
    
    // Mostramos la alerta con el folio devuelto por el servidor
    alert(`${respuesta.data.mensaje}\nFolio de Venta: ${respuesta.data.folio}\nTotal Cobrado: $${respuesta.data.total}`)
    
    // Limpiamos el carrito local tras la compra exitosa
    items.value = []
    guardarCarrito()
  } catch (error) {
    console.error('Error al procesar la compra en el servidor:', error)
    alert('Hubo un problema al conectar con el servidor de Laravel. Inténtalo de nuevo.')
  } finally {
    procesando.value = false
  }
}

onMounted(() => {
  cargarCarrito()
})
</script>