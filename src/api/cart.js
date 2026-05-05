import { get, post, put, del } from './request'

export function getCartList() {
  return get('/api/cart')
}

export function addToCart(data) {
  return post('/api/cart', data)
}

export function updateCartItem(id, data) {
  return put(`/api/cart/${id}`, data)
}

export function removeCartItem(id) {
  return del(`/api/cart/${id}`)
}

export function clearCart() {
  return del('/api/cart')
}

export function syncCart(data) {
  return post('/api/cart/sync', data)
}
