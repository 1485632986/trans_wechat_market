<template>
  <view class="category">
    <view class="category-left">
      <scroll-view scroll-y class="left-scroll">
        <view
          v-for="(item, index) in seriesList"
          :key="item.id"
          class="left-item"
          :class="{ active: currentSeriesIndex === index }"
          @click="selectSeries(index)"
        >
          <text>{{ item.name }}</text>
        </view>
      </scroll-view>
    </view>

    <view class="category-right">
      <scroll-view scroll-y class="right-scroll">
        <view v-if="currentSeriesItems.length" class="right-grid">
          <view
            v-for="item in currentSeriesItems"
            :key="item.id"
            class="right-item"
            @click="goSeriesDetail(item)"
          >
            <image class="right-item-image" :src="item.image" mode="aspectFill" lazy-load />
            <text class="right-item-name">{{ item.name }}</text>
          </view>
        </view>
        <EmptyState v-else text="暂无商品" />
      </scroll-view>
    </view>
  </view>
</template>

<script>
import { getSeriesList, getSeriesItems } from '@/api/category'
import EmptyState from '@/components/EmptyState.vue'

export default {
  components: { EmptyState },
  data() {
    return {
      seriesList: [],
      seriesItemsMap: {},
      currentSeriesIndex: 0
    }
  },
  computed: {
    currentSeries() {
      return this.seriesList[this.currentSeriesIndex] || {}
    },
    currentSeriesItems() {
      return this.seriesItemsMap[this.currentSeries.id] || []
    }
  },
  onLoad() {
    this.loadSeries()
  },
  methods: {
    async loadSeries() {
      try {
        const res = await getSeriesList()
        this.seriesList = res.data || []
        if (this.seriesList.length) {
          this.loadSeriesItems(this.seriesList[0].id)
        }
      } catch (e) {}
    },
    async loadSeriesItems(seriesId) {
      if (this.seriesItemsMap[seriesId]) return
      try {
        const res = await getSeriesItems(seriesId)
        this.$set(this.seriesItemsMap, seriesId, res.data || [])
      } catch (e) {}
    },
    selectSeries(index) {
      this.currentSeriesIndex = index
      const series = this.seriesList[index]
      if (series) {
        this.loadSeriesItems(series.id)
      }
    },
    goSeriesDetail(item) {
      uni.navigateTo({
        url: '/pages/category-detail/index?seriesId=' + item.id + '&seriesName=' + encodeURIComponent(item.name)
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.category {
  display: flex;
  height: 100vh;
  background: #fff;
}

.category-left {
  width: 200rpx;
  background: #f5f5f5;
  flex-shrink: 0;
}

.left-scroll {
  height: 100%;
}

.left-item {
  padding: 32rpx 20rpx;
  text-align: center;
  font-size: 26rpx;
  color: #666;
  position: relative;

  &.active {
    background: #fff;
    color: #ff6b35;
    font-weight: bold;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 6rpx;
      height: 40rpx;
      background: #ff6b35;
      border-radius: 0 3rpx 3rpx 0;
    }
  }
}

.category-right {
  flex: 1;
  padding: 20rpx;
}

.right-scroll {
  height: 100%;
}

.right-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.right-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx;
  background: #f9f9f9;
  border-radius: 12rpx;
}

.right-item-image {
  width: 140rpx;
  height: 140rpx;
  border-radius: 8rpx;
  background: #eee;
}

.right-item-name {
  font-size: 24rpx;
  color: #333;
  margin-top: 12rpx;
  text-align: center;
}
</style>
