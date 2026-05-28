import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  // 1. Estado: Intenta cargar lo que esté en localStorage, si no hay nada empieza vacío []
  state: () => ({
    items: JSON.parse(localStorage.getItem('carrito') || '[]')
  }),

  // 2. Getters: Operaciones matemáticas reactivas automáticas
  getters: {
    // Suma la cantidad de piezas de todos los productos en el carrito
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.cantidad, 0),
    
    // Multiplica el precio por la cantidad de cada producto y saca el total general
    totalPrecio: (state) => state.items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0),
    
    // Busca un producto por su ID para saber cuántas piezas hay añadidas
    cantidadDeProducto: (state) => (id) => {
      const producto = state.items.find(i => i.id === id)
      return producto ? producto.cantidad : 0
    }
  },

  // 3. Actions: Los métodos que mandas a llamar desde tus botones
  actions: {
    // Añade un producto al carrito o incrementa su cantidad si ya existía
    agregar(producto) {
      const existe = this.items.find(item => item.id === producto.id)
      
      if (existe) {
        existe.cantidad++
      } else {
        // Clonamos el producto y le metemos la propiedad cantidad inicializada en 1
        this.items.push({ ...producto, cantidad: 1 })
      }
    },

    // Quita una pieza de un producto. Si la cantidad llega a 0, lo borra de la lista
    quitar(id) {
      const existe = this.items.find(item => item.id === id)
      
      if (existe) {
        existe.cantidad--
        if (existe.cantidad <= 0) {
          this.items = this.items.filter(item => item.id !== id)
        }
      }
    },

    // Permite cambiar la cantidad manualmente (por si se usa un input numérico)
    cambiarCantidad(id, cantidad) {
      const existe = this.items.find(item => item.id === id)
      
      if (existe) {
        existe.cantidad = cantidad
        if (existe.cantidad <= 0) {
          this.items = this.items.filter(item => item.id !== id)
        }
      }
    },

    // Borra todos los elementos de golpe
    vaciar() {
      this.items = []
    }
  }
})

// 🚀 CONFIGURACIÓN DE LA PERSISTENCIA AUTOMÁTICA
// Esta función se ejecuta sola: cada vez que el carrito cambie, guarda el nuevo estado en el navegador
const carrito = useCarritoStore()
carrito.$subscribe((mutation, state) => {
  localStorage.setItem('carrito', JSON.stringify(state.items))
})