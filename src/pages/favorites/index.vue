<template>
  <view class="favorites">
    <view v-if="list.length" class="fav-list">
      <view
        v-for="item in list"
        :key="item.id"
        class="fav-item"
        @click="goDetail(item)"
      >
        <image class="fav-image" :src="item.image" mode="aspectFill" />
        <view class="fav-info">
          <text class="fav-name">{{ item.name }}</text>
          <text class="fav-price">¥{{ formatPrice(item.price) }}</text>
        </view>
        <view class="fav-action" @click.stop="removeFav(item)">
          <u-icon name="heart-fill" size="40" color="#ff6b35" />
        </view>
      </view>
    </view>
    <EmptyState v-else text="暂无收藏" show-button button-text="去逛逛" @action="goHome" />
  </view>
</template>

<script>
import { getFavorites, removeFavorite } from '@/api/user'
import { formatPrice } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'

export default {
  components: { EmptyState },
  data() {
    return {
      list: []
    }
  },
  onLoad() {
    this.loadFavorites()
  },
  methods: {
    formatPrice,
    async loadFavorites() {
      try {
        var res = await getFavorites()
        this.list = (res.data && res.data.records) || []
      } catch (e) {}
    },
    async removeFav(item) {
      var self = this
      uni.showModal({
        title: '提示',
        content: '确定取消收藏？',
        success: async function(res) {
          if (res.confirm) {
            try {
              await removeFavorite(item.productId)
              uni.showToast({ title: '已取消收藏', icon: 'success' })
              self.loadFavorites()
            } catch (e) {
              uni.showToast({ title: '操作失败', icon: 'none' })
            }
          }
        }
      })
    },
    goDetail(item) {
      uni.navigateTo({ url: '/pages/product/detail?id=' + item.productId })
    },
    goHome() {
      uni.switchTab({ url: '/pages/index/index' })
    }
  }
}
</script>

<style lang="scss" scoped>
.favorites {
  min-height: 100vh;
  background: #f5f5f5;
}

.fav-list {
  padding: 20rpx 24rpx;
}

.fav-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.fav-image {
  width: 140rpx;
  height: 140rpx;
  border-radius: 8rpx;
  flex-shrink: 0;
  background: #f5f5f5;
}

.fav-info {
  flex: 1;
  margin-left: 20rpx;
}

.fav-name {
  font-size: 26rpx;
  color: #333;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.fav-price {
  font-size: 30rpx;
  color: #ff6b35;
  font-weight: bold;
  margin-top: 12rpx;
  display: block;
}

.fav-action {
  padding: 8rpx;
}
</style>
