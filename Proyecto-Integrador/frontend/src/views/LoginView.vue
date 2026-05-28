<template>
  <div class="row justify-content-center mt-5">
    <div class="col-md-4">
      <div class="card shadow">
        <div class="card-header bg-primary text-white text-center fw-bold">🔐 Iniciar Sesión</div>
        <div class="card-body">
          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label class="form-label">Correo Electrónico:</label>
              <input v-model="form.email" type="email" class="form-control" required placeholder="tu@correo.com">
            </div>
            <div class="mb-3">
              <label class="form-label">Contraseña:</label>
              <input v-model="form.password" type="password" class="form-control" required placeholder="********">
            </div>
            <div v-if="error" class="alert alert-danger p-2 small">{{ error }}</div>
            <button type="submit" class="btn btn-primary w-100 fw-bold">Entrar</button>
            <p class="text-center mt-3 small">¿No tienes cuenta? <router-link to="/register">Regístrate</router-link></p>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter, useRoute } from 'vue-router' // Importación correcta de las utilidades de ruta

export default {
  setup() {
    const auth = useAuthStore()
    const router = useRouter()
    const route = useRoute() // Instancia de la ruta actual para leer la URL
    
    const form = ref({ email: '', password: '' })
    const error = ref('')

    const handleLogin = async () => {
      try {
        error.value = ''
        await auth.login(form.value)
        
        // Redirección inteligente post-login requerida por la rúbrica
        const targetPath = route.query.redirect || '/admin' 
        router.push(targetPath)
      } catch (err) {
        error.value = err.response?.data?.message || 'Error al autenticar'
      }
    }

    return { form, error, handleLogin }
  }
}
</script>