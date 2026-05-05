<template>
  <view class="category-detail">
    <view class="series-header">
      <text class="series-name">{{ seriesName }}</text>
    </view>

    <view class="product-list">
      <view
        v-for="item in productList"
        :key="item.id"
        class="product-item"
        @click="goProductDetail(item)"
      >
        <image class="product-image" :src="item.image" mode="aspectFill" lazy-load />
        <view class="product-info">
          <text class="product-name">{{ item.name }}</text>
          <view class="price-row">
            <text class="price">¥{{ formatPrice(item.price) }}</text>
            <text v-if="item.originalPrice" class="original-price">¥{{ formatPrice(item.originalPrice) }}</text>
          </view>
          <text class="sales">{{ formatCount(item.sales) }}人付款</text>
        </view>
      </view>
    </view>

    <Loading :loading="loading" />
    <EmptyState v-if="!loading && !productList.length" text="暂无商品" />
  </view>
</template>

<script>
import { getProductsBySeries } from '@/api/category'
import { formatPrice, formatCount } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'
import Loading from '@/components/Loading.vue'

export default {
  components: { EmptyState, Loading },
  data() {
    return {
      seriesId: '',
      seriesName: '',
      productList: [],
      loading: false
    }
  },
  onLoad(options) {
    this.seriesId = options.seriesId
    this.seriesName = decodeURIComponent(options.seriesName || '系列详情')
    uni.setNavigationBarTitle({ title: this.seriesName })
    this.loadProducts()
  },
  methods: {
    formatPrice,
    formatCount,
    async loadProducts() {
      this.loading = true
      try {
        const res = await getProductsBySeries(this.seriesId)
        this.productList = (res.data && res.data.records) || []
      } catch (e) {} finally {
        this.loading = false
      }
    },
    goProductDetail(item) {
      uni.navigateTo({
        url: '/pages/product/detail?id=' + item.id
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.category-detail {
  padding-bottom: 20rpx;
}

.series-header {
  padding: 24rpx;
  background: #fff;
  border-bottom: 1rpx solid #eee;
}

.series-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.product-list {
  padding: 20rpx 24rpx;
}

.product-item {
  display: flex;
  background: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
  padding: 20rpx;
}

.product-image {
  width: 200rpx;
  height: 200rpx;
  border-radius: 8rpx;
  flex-shrink: 0;
  background: #f5f5f5;
}

.product-info {
  flex: 1;
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.product-name {
  font-size: 28rpx;
  color: #333;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.price-row {
  display: flex;
  align-items: baseline;
  margin-top: 16rpx;
}

.price {
  font-size: 34rpx;
  color: #ff6b35;
  font-weight: bold;
}

.original-price {
  font-size: 22rpx;
  color: #999;
  text-decoration: line-through;
  margin-left: 12rpx;
}

.sales {
  font-size: 22rpx;
  color: #999;
  margin-top: 8rpx;
}
</style>
