import { getToken, setToken, removeToken, getUserInfo, setUserInfo, removeUserInfo } from '@/utils/auth'
import { wxLoginApi, getUserProfile } from '@/api/user'

const state = {
  token: getToken() || '',
  userInfo: getUserInfo() || null
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
    setToken(token)
  },
  SET_USER_INFO(state, userInfo) {
    state.userInfo = userInfo
    setUserInfo(userInfo)
  },
  CLEAR_USER(state) {
    state.token = ''
    state.userInfo = null
    removeToken()
    removeUserInfo()
  }
}

const actions = {
  async login({ commit, dispatch }) {
    try {
      const code = await new Promise((resolve, reject) => {
        uni.login({
          provider: 'weixin',
          success: (res) => resolve(res.code),
          fail: reject
        })
      })
      const res = await wxLoginApi(code)
      commit('SET_TOKEN', res.data.token)
      commit('SET_USER_INFO', res.data.userInfo)
      dispatch('cart/syncCartFromServer', null, { root: true })
      return res.data
    } catch (e) {
      uni.showToast({ title: '登录失败', icon: 'none' })
      throw e
    }
  },

  async fetchProfile({ commit }) {
    try {
      const res = await getUserProfile()
      commit('SET_USER_INFO', res.data)
      return res.data
    } catch (e) {
      return null
    }
  },

  logout({ commit, dispatch }) {
    commit('CLEAR_USER')
    dispatch('cart/clearCartState', null, { root: true })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
