<template>
  <view class="product-detail">
    <swiper class="detail-swiper" :indicator-dots="true" :autoplay="true" circular>
      <swiper-item v-for="(img, idx) in detailImages" :key="idx">
        <image class="detail-image" :src="img" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <view class="detail-info">
      <view class="price-section">
        <text class="current-price">¥{{ formatPrice(product.price) }}</text>
        <text v-if="product.originalPrice" class="original-price">¥{{ formatPrice(product.originalPrice) }}</text>
      </view>
      <text class="product-name">{{ product.name }}</text>
      <view class="meta-row">
        <text class="meta-sales">{{ formatCount(product.sales) }}人付款</text>
        <text class="meta-stock">库存 {{ product.stock }}</text>
      </view>
    </view>

    <view class="detail-desc">
      <view class="desc-title">商品详情</view>
      <view class="desc-content">
        <text>{{ product.description || '暂无详情描述' }}</text>
      </view>
    </view>

    <view class="bottom-bar safe-area-bottom">
      <view class="bar-left">
        <view class="bar-icon" @click="goHome">
          <u-icon name="home" size="40" />
          <text class="bar-icon-text">首页</text>
        </view>
        <view class="bar-icon" @click="toggleFavorite">
          <u-icon :name="isFavorite ? 'heart-fill' : 'heart'" size="40" :color="isFavorite ? '#ff6b35' : '#666'" />
          <text class="bar-icon-text">收藏</text>
        </view>
      </view>
      <view class="bar-right">
        <view class="btn-cart" @click="addToCart">加入购物车</view>
        <view class="btn-buy" @click="buyNow">立即购买</view>
      </view>
    </view>
  </view>
</template>

<script>
import { getProductDetail } from '@/api/product'
import { addFavorite, removeFavorite } from '@/api/user'
import { formatPrice, formatCount } from '@/utils/format'

export default {
  data() {
    return {
      productId: '',
      product: {},
      isFavorite: false
    }
  },
  computed: {
    detailImages() {
      if (this.product.images && this.product.images.length) {
        return this.product.images
      }
      return this.product.image ? [this.product.image] : []
    }
  },
  onLoad(options) {
    this.productId = options.id
    this.loadDetail()
  },
  onShareAppMessage() {
    return {
      title: this.product.name,
      path: '/pages/product/detail?id=' + this.productId
    }
  },
  methods: {
    formatPrice,
    formatCount,
    async loadDetail() {
      try {
        const res = await getProductDetail(this.productId)
        this.product = res.data || {}
      } catch (e) {}
    },
    addToCart() {
      this.$store.dispatch('cart/addToCart', {
        id: this.product.id,
        name: this.product.name,
        image: this.product.image,
        price: this.product.price,
        stock: this.product.stock
      })
    },
    buyNow() {
      this.addToCart()
      uni.switchTab({ url: '/pages/cart/index' })
    },
    async toggleFavorite() {
      try {
        if (this.isFavorite) {
          await removeFavorite(this.productId)
          this.isFavorite = false
          uni.showToast({ title: '已取消收藏', icon: 'none' })
        } else {
          await addFavorite(this.productId)
          this.isFavorite = true
          uni.showToast({ title: '已收藏', icon: 'success' })
        }
      } catch (e) {
        uni.showToast({ title: '操作失败', icon: 'none' })
      }
    },
    goHome() {
      uni.switchTab({ url: '/pages/index/index' })
    }
  }
}
</script>

<style lang="scss" scoped>
.product-detail {
  padding-bottom: 120rpx;
  background: #f5f5f5;
}

.detail-swiper {
  height: 600rpx;
}

.detail-image {
  width: 100%;
  height: 100%;
}

.detail-info {
  background: #fff;
  padding: 24rpx;
}

.price-section {
  display: flex;
  align-items: baseline;
}

.current-price {
  font-size: 44rpx;
  color: #ff6b35;
  font-weight: bold;
}

.original-price {
  font-size: 26rpx;
  color: #999;
  text-decoration: line-through;
  margin-left: 16rpx;
}

.product-name {
  font-size: 30rpx;
  color: #333;
  margin-top: 12rpx;
  line-height: 1.5;
}

.meta-row {
  display: flex;
  justify-content: space-between;
  margin-top: 12rpx;
}

.meta-sales,
.meta-stock {
  font-size: 24rpx;
  color: #999;
}

.detail-desc {
  margin-top: 16rpx;
  background: #fff;
  padding: 24rpx;
}

.desc-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 16rpx;
}

.desc-content {
  font-size: 26rpx;
  color: #666;
  line-height: 1.8;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  background: #fff;
  padding: 12rpx 24rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.bar-left {
  display: flex;
  margin-right: 24rpx;
}

.bar-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 24rpx;
}

.bar-icon-text {
  font-size: 20rpx;
  color: #666;
  margin-top: 4rpx;
}

.bar-right {
  flex: 1;
  display: flex;
  border-radius: 44rpx;
  overflow: hidden;
}

.btn-cart,
.btn-buy {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  font-size: 28rpx;
  color: #fff;
}

.btn-cart {
  background: #ff9900;
}

.btn-buy {
  background: #ff6b35;
}
</style>
