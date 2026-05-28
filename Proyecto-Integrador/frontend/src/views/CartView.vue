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
            <button @click="procesarCompra" class="btn btn-success btn-block py-2 fw-bold shadow-sm">
              Finalizar Compra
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

const items = ref([])

const cargarCarrito = () => {
  items.value = JSON.parse(localStorage.getItem('carrito') || '[]')
}

const guardarCarrito = () => {
  localStorage.setItem('carrito', JSON.stringify(items.value))
  // Despacha un evento global para que el icono de la barra de navegación se entere del cambio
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

const procesarCompra = () => {
  alert('¡Compra procesada con éxito! Próximamente se conectará con el backend en la Práctica 5.')
  items.value = []
  guardarCarrito()
}

onMounted(() => {
  cargarCarrito()
})
</script>