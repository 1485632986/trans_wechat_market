<template>
  <view class="cart">
    <view v-if="cartItems.length" class="cart-list">
      <view
        v-for="item in cartItems"
        :key="item.id"
        class="cart-item"
      >
        <view class="item-checkbox" @click="toggleSelect(item.id)">
          <u-icon
            :name="item.selected ? 'checkmark-circle-fill' : 'circle'"
            size="44"
            :color="item.selected ? '#ff6b35' : '#ccc'"
          />
        </view>
        <image class="item-image" :src="item.image" mode="aspectFill" @click="goDetail(item)" />
        <view class="item-info">
          <text class="item-name">{{ item.name }}</text>
          <text class="item-price">¥{{ formatPrice(item.price) }}</text>
          <view class="item-quantity">
            <view class="qty-btn" @click="changeQty(item, -1)">
              <u-icon name="minus" size="24" />
            </view>
            <text class="qty-num">{{ item.quantity }}</text>
            <view class="qty-btn" @click="changeQty(item, 1)">
              <u-icon name="plus" size="24" />
            </view>
          </view>
        </view>
        <view class="item-delete" @click="removeItem(item.id)">
          <u-icon name="trash" size="36" color="#999" />
        </view>
      </view>
    </view>

    <EmptyState v-else text="购物车空空如也" show-button button-text="去逛逛" @action="goHome" />

    <view v-if="cartItems.length" class="cart-footer safe-area-bottom">
      <view class="footer-left" @click="toggleSelectAll">
        <u-icon
          :name="isAllSelected ? 'checkmark-circle-fill' : 'circle'"
          size="44"
          :color="isAllSelected ? '#ff6b35' : '#ccc'"
        />
        <text class="select-all-text">全选</text>
      </view>
      <view class="footer-right">
        <view class="total-section">
          <text class="total-label">合计：</text>
          <text class="total-price">¥{{ formatPrice(totalPrice) }}</text>
        </view>
        <view class="checkout-btn" @click="checkout">
          结算({{ selectedCount }})
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'
import { formatPrice } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'

export default {
  components: { EmptyState },
  computed: {
    ...mapGetters('cart', ['cartItems', 'isAllSelected', 'totalPrice']),
    selectedCount() {
      return this.cartItems.filter(item => item.selected).length
    }
  },
  methods: {
    formatPrice,
    toggleSelect(itemId) {
      this.$store.dispatch('cart/toggleSelect', itemId)
    },
    toggleSelectAll() {
      this.$store.dispatch('cart/toggleSelectAll')
    },
    changeQty(item, delta) {
      const newQty = item.quantity + delta
      if (newQty < 1) return
      this.$store.dispatch('cart/updateQuantity', { itemId: item.id, quantity: newQty })
    },
    removeItem(itemId) {
      uni.showModal({
        title: '提示',
        content: '确定删除该商品？',
        success: (res) => {
          if (res.confirm) {
            this.$store.dispatch('cart/removeFromCart', itemId)
          }
        }
      })
    },
    checkout() {
      this.$store.dispatch('cart/checkout')
    },
    goDetail(item) {
      uni.navigateTo({ url: `/pages/product/detail?id=${item.productId}` })
    },
    goHome() {
      uni.switchTab({ url: '/pages/index/index' })
    }
  }
}
</script>

<style lang="scss" scoped>
.cart {
  padding-bottom: 120rpx;
  min-height: 100vh;
  background: #f5f5f5;
}

.cart-list {
  padding: 20rpx 24rpx;
}

.cart-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.item-checkbox {
  margin-right: 16rpx;
}

.item-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 8rpx;
  flex-shrink: 0;
  background: #f5f5f5;
}

.item-info {
  flex: 1;
  margin-left: 20rpx;
}

.item-name {
  font-size: 26rpx;
  color: #333;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.item-price {
  font-size: 30rpx;
  color: #ff6b35;
  font-weight: bold;
  margin-top: 12rpx;
  display: block;
}

.item-quantity {
  display: flex;
  align-items: center;
  margin-top: 12rpx;
}

.qty-btn {
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 8rpx;
}

.qty-num {
  min-width: 60rpx;
  text-align: center;
  font-size: 28rpx;
  color: #333;
}

.item-delete {
  margin-left: 12rpx;
  padding: 8rpx;
}

.cart-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 16rpx 24rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.footer-left {
  display: flex;
  align-items: center;
}

.select-all-text {
  font-size: 26rpx;
  color: #333;
  margin-left: 8rpx;
}

.footer-right {
  display: flex;
  align-items: center;
}

.total-section {
  margin-right: 20rpx;
}

.total-label {
  font-size: 26rpx;
  color: #333;
}

.total-price {
  font-size: 34rpx;
  color: #ff6b35;
  font-weight: bold;
}

.checkout-btn {
  background: #ff6b35;
  color: #fff;
  padding: 16rpx 40rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
}
</style>
