<template>
  <div class="container my-5">
    <h2 class="text-center mb-4 text-primary fw-bold">Nuestro Catálogo de Productos</h2>
    
    <div v-if="cargando" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando productos...</span>
      </div>
    </div>

    <div v-else class="row g-4">
      <div v-for="producto in productos" :key="producto.id" class="col-12 col-md-4 col-lg-3">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold text-dark">{{ producto.nombre }}</h5>
            <p class="card-text text-muted flex-grow-1">{{ producto.descripcion || 'Sin descripción disponible.' }}</p>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <span class="fs-5 fw-bold text-success">${{ producto.precio }}</span>
              
              <!-- Botón Reactivo conectado al LocalStorage -->
              <button 
                @click="agregarAlCarrito(producto)"
                class="btn btn-sm"
                :class="obtenerCantidad(producto.id) > 0 ? 'btn-warning' : 'btn-primary'"
              >
                <span v-if="obtenerCantidad(producto.id) > 0">
                  En carrito ({{ obtenerCantidad(producto.id) }})
                </span>
                <span v-else>
                  Agregar al carrito
                </span>
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const productos = ref([])
const cargando = ref(true)
const carritoItems = ref([])

// PRODUCTOS DE RESPALDO POR SI LA API ESTÁ VACÍA
const productosMock = [
  { id: 1, nombre: 'Cámara Réflex Digital', descripcion: 'Cámara profesional con lente de 18-55mm y sensor de 24.1 MP.', precio: 12500 },
  { id: 2, nombre: 'Audífonos Inalámbricos', descripcion: 'Audífonos con cancelación de ruido activa y 40 horas de batería.', precio: 3499 },
  { id: 3, nombre: 'Monitor Gamer 27"', descripcion: 'Monitor curvo Full HD con tasa de refresco de 165Hz y 1ms de respuesta.', precio: 5800 },
  { id: 4, nombre: 'Teclado Mecánico RGB', descripcion: 'Teclado switch otemu blue con retroiluminación personalizada.', precio: 1200 }
]

const cargarCarrito = () => {
  carritoItems.value = JSON.parse(localStorage.getItem('carrito') || '[]')
}

const obtenerCantidad = (id) => {
  const encontrado = carritoItems.value.find(item => item.id === id)
  return encontrado ? encontrado.cantidad : 0
}

const agregarAlCarrito = (producto) => {
  const existe = carritoItems.value.find(item => item.id === producto.id)
  if (existe) {
    existe.cantidad++
  } else {
    carritoItems.value.push({ ...producto, cantidad: 1 })
  }
  localStorage.setItem('carrito', JSON.stringify(carritoItems.value))
  window.dispatchEvent(new Event('storage'))
  cargarCarrito()
}

onMounted(async () => {
  cargarCarrito()
  try {
    const respuesta = await axios.get('http://localhost:8000/api/productos')
    // Si la API responde pero no trae datos, inyectamos los de prueba
    if (respuesta.data && respuesta.data.length > 0) {
      productos.value = respuesta.data
    } else {
      productos.value = productosMock
    }
  } catch (error) {
    console.error('Error al cargar productos de la API, usando respaldo:', error)
    productos.value = productosMock
  } finally {
    cargando.value = false
  }
})
</script>