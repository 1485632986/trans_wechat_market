const BASE_URL = 'https://api.example.com'
const USE_MOCK = process.env.NODE_ENV === 'development'

function request(options) {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('tws_token')
    const header = {
      'Content-Type': 'application/json',
      ...(options.header || {})
    }
    if (token) {
      header['Authorization'] = `Bearer ${token}`
    }

    if (USE_MOCK) {
      import('../mock/index.js').then((mockModule) => {
        const mockData = mockModule.default
        const key = `${options.method || 'GET'} ${options.url}`
        if (mockData[key]) {
          setTimeout(() => {
            resolve(mockData[key])
          }, 300)
        } else {
          for (const pattern in mockData) {
            const regex = new RegExp('^' + pattern.replace(/\{[^}]+\}/g, '[^/]+') + '$')
            if (regex.test(key)) {
              setTimeout(() => {
                resolve(mockData[pattern])
              }, 300)
              return
            }
          }
          resolve({ code: 0, data: null, message: 'ok' })
        }
      })
      return
    }

    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data,
      header,
      success: (res) => {
        if (res.statusCode === 200) {
          const data = res.data
          if (data.code === 0) {
            resolve(data)
          } else if (data.code === 401) {
            uni.removeStorageSync('tws_token')
            uni.showToast({ title: '请重新登录', icon: 'none' })
            reject(new Error('Unauthorized'))
          } else {
            uni.showToast({ title: data.message || '请求失败', icon: 'none' })
            reject(new Error(data.message))
          }
        } else {
          uni.showToast({ title: '网络异常', icon: 'none' })
          reject(new Error(`HTTP ${res.statusCode}`))
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络连接失败', icon: 'none' })
        reject(err)
      }
    })
  })
}

export function get(url, data) {
  return request({ url, method: 'GET', data })
}

export function post(url, data) {
  return request({ url, method: 'POST', data })
}

export function put(url, data) {
  return request({ url, method: 'PUT', data })
}

export function del(url, data) {
  return request({ url, method: 'DELETE', data })
}

export default { get, post, put, del }
