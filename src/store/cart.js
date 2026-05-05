import storage from '@/utils/storage'
import { getCartList } from '@/api/cart'

const CART_KEY = 'cart_items'

function loadLocalCart() {
  return storage.get(CART_KEY) || []
}

function saveLocalCart(items) {
  storage.set(CART_KEY, items)
}

const state = {
  items: loadLocalCart()
}

const getters = {
  cartItems: (state) => state.items,
  cartCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
  selectedItems: (state) => state.items.filter((item) => item.selected),
  isAllSelected: (state) => state.items.length > 0 && state.items.every((item) => item.selected),
  totalPrice: (state) => {
    return state.items
      .filter((item) => item.selected)
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
  }
}

const mutations = {
  SET_CART_ITEMS(state, items) {
    state.items = items
    saveLocalCart(items)
  },
  ADD_ITEM(state, product) {
    const exist = state.items.find((item) => item.productId === product.id)
    if (exist) {
      exist.quantity += product.quantity || 1
    } else {
      state.items.push({
        id: Date.now().toString(),
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: product.quantity || 1,
        selected: true,
        stock: product.stock || 99
      })
    }
    saveLocalCart(state.items)
  },
  REMOVE_ITEM(state, itemId) {
    state.items = state.items.filter((item) => item.id !== itemId)
    saveLocalCart(state.items)
  },
  UPDATE_QUANTITY(state, { itemId, quantity }) {
    const item = state.items.find((item) => item.id === itemId)
    if (item) {
      item.quantity = Math.max(1, Math.min(quantity, item.stock))
    }
    saveLocalCart(state.items)
  },
  TOGGLE_SELECT(state, itemId) {
    const item = state.items.find((item) => item.id === itemId)
    if (item) {
      item.selected = !item.selected
    }
    saveLocalCart(state.items)
  },
  TOGGLE_SELECT_ALL(state, selected) {
    state.items.forEach((item) => {
      item.selected = selected
    })
    saveLocalCart(state.items)
  },
  CLEAR_CART(state) {
    state.items = []
    saveLocalCart([])
  }
}

const actions = {
  addToCart({ commit }, product) {
    commit('ADD_ITEM', product)
    uni.showToast({ title: '已加入购物车', icon: 'success' })
  },
  removeFromCart({ commit }, itemId) {
    commit('REMOVE_ITEM', itemId)
  },
  updateQuantity({ commit }, payload) {
    commit('UPDATE_QUANTITY', payload)
  },
  toggleSelect({ commit }, itemId) {
    commit('TOGGLE_SELECT', itemId)
  },
  toggleSelectAll({ commit, getters }) {
    commit('TOGGLE_SELECT_ALL', !getters.isAllSelected)
  },
  clearCartState({ commit }) {
    commit('CLEAR_CART')
  },
  async syncCartFromServer({ commit, rootState }) {
    if (!rootState.user.token) return
    try {
      const res = await getCartList()
      if (res.data && res.data.length) {
        commit('SET_CART_ITEMS', res.data)
      }
    } catch (e) {
      // sync silently
    }
  },
  checkout({ getters, rootState }) {
    const selected = getters.selectedItems
    if (!selected.length) {
      uni.showToast({ title: '请选择商品', icon: 'none' })
      return
    }
    if (!rootState.user.token) {
      uni.showToast({ title: '请先登录', icon: 'none' })
      return
    }
    uni.navigateTo({ url: '/pages/order/detail?action=create' })
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
