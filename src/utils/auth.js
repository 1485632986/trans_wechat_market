import storage from './storage'

const TOKEN_KEY = 'token'
const USER_INFO_KEY = 'userInfo'

export function getToken() {
  return storage.get(TOKEN_KEY)
}

export function setToken(token) {
  return storage.set(TOKEN_KEY, token)
}

export function removeToken() {
  return storage.remove(TOKEN_KEY)
}

export function getUserInfo() {
  return storage.get(USER_INFO_KEY)
}

export function setUserInfo(userInfo) {
  return storage.set(USER_INFO_KEY, userInfo)
}

export function removeUserInfo() {
  return storage.remove(USER_INFO_KEY)
}
