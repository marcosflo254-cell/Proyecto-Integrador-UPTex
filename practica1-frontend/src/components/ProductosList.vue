<template>
  <div class="row">
    <div v-if="mensaje" :class="['alert alert-dismissible fade show fw-bold', claseAlerta]" role="alert">
      {{ mensaje }}
    </div>

    <div class="col-md-4 mb-4">
      <div class="card shadow-sm">
        <div :class="['card-header text-white text-center fw-bold', editando ? 'bg-warning text-dark' : 'bg-primary']">
          {{ editando ? '📝 Editar Producto' : '➕ Agregar Producto' }}
        </div>
        <div class="card-body">
          <form @submit.prevent="guardar">
            <div class="mb-3">
              <label class="form-label fw-semibold">Nombre del Artículo:</label>
              <input v-model="form.nombre" type="text" class="form-control" required placeholder="Ej. Smart TV">
            </div>
            <div class="mb-3">
              <label class="form-label fw-semibold">Descripción Técnica:</label>
              <textarea v-model="form.descripcion" class="form-control" rows="2" placeholder="Detalles..."></textarea>
            </div>
            <div class="row">
              <div class="col-6 mb-3">
                <label class="form-label fw-semibold">Precio (MXN):</label>
                <input v-model.number="form.precio" type="number" step="0.01" min="0" class="form-control" required>
              </div>
              <div class="col-6 mb-3">
                <label class="form-label fw-semibold">Stock:</label>
                <input v-model.number="form.stock" type="number" min="0" class="form-control" required>
              </div>
            </div>
            <div class="d-grid gap-2">
              <button type="submit" :class="['btn fw-bold', editando ? 'btn-warning text-dark' : 'btn-primary']">
                {{ editando ? 'Actualizar Cambios' : 'Guardar en Base de Datos' }}
              </button>
              <button v-if="editando" type="button" @click="cancelarEdicion" class="btn btn-secondary">Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div class="col-md-8">
      <div class="card shadow-sm">
        <div class="card-header bg-dark text-white fw-bold">Productos Registrados en MySQL</div>
        <div class="card-body p-0">
          <table class="table table-hover align-middle mb-0 text-center">
            <thead class="table-light">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="prod in productos" :key="prod.id">
                <td>{{ prod.id }}</td>
                <td class="text-start">
                  <strong>{{ prod.nombre }}</strong>
                  <small class="text-muted d-block text-truncate" style="max-width: 220px;">{{ prod.descripcion }}</small>
                </td>
                <td class="fw-bold text-success">${{ parseFloat(prod.precio).toFixed(2) }}</td>
                <td><span class="badge bg-success">{{ prod.stock }} unidades</span></td>
                <td>
                  <div class="btn-group btn-group-sm">
                    <button @click="cargarEdicion(prod)" class="btn btn-warning text-dark">Editar</button>
                    <button @click="eliminar(prod.id)" class="btn btn-danger">Eliminar</button>
                  </div>
                </td>
              </tr>
              <tr v-if="productos.length === 0">
                <td colspan="5" class="text-muted p-4">No hay registros de productos disponibles.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../services/productoService'

export default {
  name: 'ProductosList',
  setup() {
    const productos = ref([])
    const editando = ref(false)
    const form = ref({ id: null, nombre: '', descripcion: '', precio: 0, stock: 0 })
    const mensaje = ref('')
    const claseAlerta = ref('')

    const lanzarAlerta = (msg, exito = true) => {
      mensaje.value = msg
      claseAlerta.value = exito ? 'alert-success border-success' : 'alert-danger border-danger'
      setTimeout(() => { mensaje.value = '' }, 3000)
    }

    const listar = async () => {
      try {
        const res = await getProductos()
        productos.value = res.data
      } catch (err) {
        lanzarAlerta('Error de conexión con la API Rest de Laravel', false)
      }
    }

    const guardar = async () => {
      try {
        if (editando.value) {
          await updateProducto(form.value.id, form.value)
          lanzarAlerta('¡Producto actualizado con éxito!')
          cancelarEdicion()
        } else {
          await createProducto(form.value)
          lanzarAlerta('¡Producto registrado con éxito!')
          limpiarForm()
        }
        listar()
      } catch (err) {
        lanzarAlerta('Error al procesar la operación', false)
      }
    }

    const cargarEdicion = (prod) => {
      editando.value = true
      form.value = { ...prod, precio: parseFloat(prod.precio) }
    }

    const cancelarEdicion = () => {
      editando.value = false
      limpiarForm()
    }

    const eliminar = async (id) => {
      if (confirm('¿Deseas eliminar este producto de la base de datos de manera permanente?')) {
        try {
          await deleteProducto(id)
          lanzarAlerta('El producto ha sido eliminado.')
          listar()
        } catch (err) {
          lanzarAlerta('Error al intentar remover el registro', false)
        }
      }
    }

    const limpiarForm = () => {
      form.value = { id: null, nombre: '', descripcion: '', precio: 0, stock: 0 }
    }

    onMounted(() => {
      listar()
    })

    return { productos, editando, form, mensaje, claseAlerta, guardar, cargarEdicion, cancelarEdicion, eliminar }
  }
}
</script>