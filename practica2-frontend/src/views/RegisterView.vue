<template>
  <div class="row justify-content-center mt-5">
    <div class="col-md-4">
      <div class="card shadow">
        <div class="card-header bg-success text-white text-center fw-bold">📝 Registro de Usuario</div>
        <div class="card-body">
          <form @submit.prevent="handleRegister">
            <div class="mb-3">
              <label class="form-label">Nombre Completo:</label>
              <input v-model="form.name" type="text" class="form-control" required placeholder="Marcos Flores">
            </div>
            <div class="mb-3">
              <label class="form-label">Correo Electrónico:</label>
              <input v-model="form.email" type="email" class="form-control" required placeholder="correo@uptex.com">
            </div>
            <div class="mb-3">
              <label class="form-label">Contraseña:</label>
              <input v-model="form.password" type="password" class="form-control" required placeholder="Mínimo 8 caracteres">
            </div>
            <div class="mb-3">
              <label class="form-label">Confirmar Contraseña:</label>
              <!-- Corregido v-model con la propiedad exacta que exige Laravel -->
              <input v-model="form.password_confirmation" type="password" class="form-control" required placeholder="Repite la contraseña">
            </div>
            <div v-if="error" class="alert alert-danger p-2 small">{{ error }}</div>
            <button type="submit" class="btn btn-success w-100 fw-bold">Registrar Cuenta</button>
            <p class="text-center mt-3 small">¿Ya tienes cuenta? <router-link to="/login">Inicia sesión</router-link></p>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const auth = useAuthStore()
    const router = useRouter()
    
    // Objeto inicializado con la estructura exacta de validación de Laravel
    const form = ref({ 
      name: '', 
      email: '', 
      password: '', 
      password_confirmation: '' 
    })
    const error = ref('')

    const handleRegister = async () => {
      try {
        error.value = ''
        await auth.register(form.value)
        router.push('/dashboard')
      } catch (err) {
        error.value = err.response?.data?.message || 'Error en el registro. Verifica los campos.'
      }
    }

    return { form, error, handleRegister }
  }
}
</script>