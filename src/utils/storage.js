const STORAGE_PREFIX = 'tws_'

const storage = {
  get(key) {
    try {
      const value = uni.getStorageSync(STORAGE_PREFIX + key)
      return value || null
    } catch (e) {
      return null
    }
  },

  set(key, value) {
    try {
      uni.setStorageSync(STORAGE_PREFIX + key, value)
      return true
    } catch (e) {
      return false
    }
  },

  remove(key) {
    try {
      uni.removeStorageSync(STORAGE_PREFIX + key)
      return true
    } catch (e) {
      return false
    }
  },

  clear() {
    try {
      uni.clearStorageSync()
      return true
    } catch (e) {
      return false
    }
  }
}

export default storage
