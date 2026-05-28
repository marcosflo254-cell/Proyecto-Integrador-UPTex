import axios from 'axios'

const api = axios.create({
    // Cambiamos 'localhost' por '127.0.0.1' para asegurar la ruta directa
    baseURL: 'http://127.0.0.1:8000/api' 
})

export const getProductos = () => api.get('/productos')
export const createProducto = (data) => api.post('/productos', data)
export const updateProducto = (id, data) => api.put(`/productos/${id}`, data)
export const deleteProducto = (id) => api.delete(`/productos/${id}`)