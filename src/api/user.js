import { get, post } from './request'

export function wxLoginApi(code) {
  return post('/api/user/login', { code })
}

export function getUserProfile() {
  return get('/api/user/profile')
}

export function updateProfile(data) {
  return post('/api/user/profile', data)
}

export function getFavorites(params) {
  return get('/api/user/favorites', params)
}

export function addFavorite(productId) {
  return post('/api/user/favorites', { productId })
}

export function removeFavorite(productId) {
  return post(`/api/user/favorites/${productId}/remove`)
}

export function getCoupons(params) {
  return get('/api/user/coupons', params)
}
