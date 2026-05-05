import { get } from './request'

export function getSeriesList() {
  return get('/api/category/series')
}

export function getSeriesItems(seriesId) {
  return get(`/api/category/series/${seriesId}/items`)
}

export function getProductsBySeries(seriesId, params) {
  return get('/api/products', { seriesId, ...params })
}
