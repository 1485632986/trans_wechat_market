<template>
  <view class="home">
    <view class="search-bar" @click="goSearch">
      <u-icon name="search" size="28" color="#999" />
      <text class="search-placeholder">搜索商品</text>
    </view>

    <swiper class="banner-swiper" :indicator-dots="true" :autoplay="true" :interval="3000" circular>
      <swiper-item v-for="item in banners" :key="item.id" @click="onBannerClick(item)">
        <image class="banner-image" :src="item.image" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <view class="section-title">
      <text>热门推荐</text>
    </view>

    <view class="product-grid">
      <ProductCard v-for="item in productList" :key="item.id" :product="item" />
    </view>

    <Loading :loading="loading" text="加载中..." />

    <view v-if="noMore && productList.length" class="no-more">
      <text>没有更多了</text>
    </view>

    <EmptyState v-if="!loading && !productList.length" text="暂无商品" />
  </view>
</template>

<script>
import { getBanners, getProductList } from '@/api/product'
import ProductCard from '@/components/ProductCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import Loading from '@/components/Loading.vue'

export default {
  components: { ProductCard, EmptyState, Loading },
  data() {
    return {
      banners: [],
      productList: [],
      page: 1,
      size: 10,
      total: 0,
      loading: false,
      noMore: false
    }
  },
  onLoad() {
    this.loadBanners()
    this.loadProducts()
  },
  onPullDownRefresh() {
    this.page = 1
    this.noMore = false
    this.productList = []
    this.loadProducts().then(() => {
      uni.stopPullDownRefresh()
    })
  },
  onReachBottom() {
    if (!this.noMore && !this.loading) {
      this.page++
      this.loadProducts()
    }
  },
  methods: {
    async loadBanners() {
      try {
        const res = await getBanners()
        this.banners = res.data || []
      } catch (e) {}
    },
    async loadProducts() {
      if (this.loading) return
      this.loading = true
      try {
        const res = await getProductList({ page: this.page, size: this.size })
        const records = res.data.records || []
        this.total = res.data.total || 0
        if (this.page === 1) {
          this.productList = records
        } else {
          this.productList = this.productList.concat(records)
        }
        if (this.productList.length >= this.total) {
          this.noMore = true
        }
      } catch (e) {} finally {
        this.loading = false
      }
    },
    onBannerClick(item) {
      if (item.link) {
        uni.navigateTo({ url: item.link })
      }
    },
    goSearch() {
      // TODO: implement search page
    }
  }
}
</script>

<style lang="scss" scoped>
.home {
  padding-bottom: 20rpx;
}

.search-bar {
  display: flex;
  align-items: center;
  margin: 20rpx 24rpx;
  padding: 16rpx 24rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
}

.search-placeholder {
  font-size: 26rpx;
  color: #999;
  margin-left: 12rpx;
}

.banner-swiper {
  height: 320rpx;
  margin: 0 24rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 100%;
  border-radius: 16rpx;
}

.section-title {
  padding: 24rpx 24rpx 12rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.product-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
  padding: 0 24rpx;
}

.no-more {
  text-align: center;
  padding: 32rpx 0;
  font-size: 24rpx;
  color: #999;
}
</style>
