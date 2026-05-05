import { get, post } from './request'

export function getOrderList(params) {
  return get('/api/orders', params)
}

export function getOrderDetail(id) {
  return get(`/api/orders/${id}`)
}

export function createOrder(data) {
  return post('/api/orders', data)
}

export function cancelOrder(id) {
  return post(`/api/orders/${id}/cancel`)
}

export function confirmReceive(id) {
  return post(`/api/orders/${id}/confirm`)
}

export function requestRefund(id, data) {
  return post(`/api/orders/${id}/refund`, data)
}
