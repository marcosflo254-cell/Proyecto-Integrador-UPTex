<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold text-primary">Tienda SPA</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" active-class="active">Inicio</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/catalogo" class="nav-link" active-class="active">Catálogo</router-link>
          </li>
        </ul>
        <div class="d-flex align-items-center gap-3">
          <CartIcon />
          
          <template v-if="auth.isAuthenticated">
            <router-link to="/admin" class="btn btn-outline-light btn-sm">Panel Admin</router-link>
            <button @click="auth.logout" class="btn btn-danger btn-sm">Salir</button>
          </template>
          <template v-else>
            <router-link to="/login" class="btn btn-outline-primary btn-sm">Iniciar Sesión</router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import CartIcon from './CartIcon.vue'

const auth = useAuthStore()
</script>