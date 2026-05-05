import { get } from './request'

export function getProductList(params) {
  return get('/api/products', params)
}

export function getProductDetail(id) {
  return get(`/api/products/${id}`)
}

export function getBanners() {
  return get('/api/banners')
}

export function searchProducts(keyword, page, size) {
  return get('/api/products', { keyword, page, size })
}
