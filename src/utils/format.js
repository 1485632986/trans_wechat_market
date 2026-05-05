export function formatPrice(price) {
  if (price === null || price === undefined) return '0.00'
  return Number(price).toFixed(2)
}

export function formatTime(timestamp, fmt = 'YYYY-MM-DD HH:mm:ss') {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  const map = {
    'YYYY': date.getFullYear(),
    'MM': String(date.getMonth() + 1).padStart(2, '0'),
    'DD': String(date.getDate()).padStart(2, '0'),
    'HH': String(date.getHours()).padStart(2, '0'),
    'mm': String(date.getMinutes()).padStart(2, '0'),
    'ss': String(date.getSeconds()).padStart(2, '0')
  }
  let result = fmt
  for (const key in map) {
    result = result.replace(key, map[key])
  }
  return result
}

export function formatCount(count) {
  if (!count && count !== 0) return '0'
  if (count >= 10000) {
    return (count / 10000).toFixed(1) + 'w'
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1) + 'k'
  }
  return String(count)
}
