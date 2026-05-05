<template>
  <view class="product-card" @click="goDetail">
    <image class="product-image" :src="product.image" mode="aspectFill" lazy-load />
    <view class="product-info">
      <text class="product-name">{{ product.name }}</text>
      <view class="product-price-row">
        <text class="product-price">¥{{ formatPrice(product.price) }}</text>
        <text v-if="product.originalPrice" class="product-original-price">¥{{ formatPrice(product.originalPrice) }}</text>
      </view>
      <view class="product-meta">
        <text class="product-sales">{{ formatCount(product.sales) }}人付款</text>
      </view>
    </view>
  </view>
</template>

<script>
import { formatPrice, formatCount } from '@/utils/format'

export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatPrice,
    formatCount,
    goDetail() {
      uni.navigateTo({
        url: `/pages/product/detail?id=${this.product.id}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.product-card {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
}

.product-image {
  width: 100%;
  height: 340rpx;
  background: #f5f5f5;
}

.product-info {
  padding: 16rpx 20rpx 20rpx;
}

.product-name {
  font-size: 26rpx;
  color: #333;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  line-height: 1.4;
}

.product-price-row {
  display: flex;
  align-items: baseline;
  margin-top: 12rpx;
}

.product-price {
  font-size: 32rpx;
  color: #ff6b35;
  font-weight: bold;
}

.product-original-price {
  font-size: 22rpx;
  color: #999;
  text-decoration: line-through;
  margin-left: 12rpx;
}

.product-meta {
  margin-top: 8rpx;
}

.product-sales {
  font-size: 22rpx;
  color: #999;
}
</style>
