<template>
  <view class="order-list">
    <view class="tabs">
      <view
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-item"
        :class="{ active: currentTab === tab.value }"
        @click="switchTab(tab.value)"
      >
        <text>{{ tab.label }}</text>
      </view>
    </view>

    <view v-if="filteredList.length" class="order-items">
      <view
        v-for="order in filteredList"
        :key="order.id"
        class="order-card"
        @click="goDetail(order)"
      >
        <view class="order-header">
          <text class="order-id">订单号：{{ order.id }}</text>
          <text class="order-status" :class="'status-' + order.status">{{ order.statusText }}</text>
        </view>
        <view v-for="(item, idx) in order.items" :key="idx" class="order-product">
          <image class="product-image" :src="item.image" mode="aspectFill" />
          <view class="product-info">
            <text class="product-name">{{ item.name }}</text>
            <view class="product-meta">
              <text class="product-price">¥{{ formatPrice(item.price) }}</text>
              <text class="product-qty">x{{ item.quantity }}</text>
            </view>
          </view>
        </view>
        <view class="order-footer">
          <text class="order-total">合计：¥{{ formatPrice(order.totalPrice) }}</text>
        </view>
      </view>
    </view>

    <EmptyState v-else text="暂无订单" />
  </view>
</template>

<script>
import { getOrderList } from '@/api/order'
import { formatPrice } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'

export default {
  components: { EmptyState },
  data() {
    return {
      tabs: [
        { label: '全部', value: -1 },
        { label: '待付款', value: 1 },
        { label: '已付款', value: 2 },
        { label: '已发货', value: 3 },
        { label: '退款', value: 5 }
      ],
      currentTab: -1,
      orderList: []
    }
  },
  computed: {
    filteredList() {
      var self = this
      if (this.currentTab === -1) return this.orderList
      return this.orderList.filter(function(order) { return order.status === self.currentTab })
    }
  },
  onLoad(options) {
    if (options.tab !== undefined) {
      this.currentTab = Number(options.tab)
    }
    this.loadOrders()
  },
  methods: {
    formatPrice,
    switchTab(tab) {
      this.currentTab = tab
    },
    async loadOrders() {
      try {
        var res = await getOrderList()
        this.orderList = (res.data && res.data.records) || []
      } catch (e) {}
    },
    goDetail(order) {
      uni.navigateTo({
        url: '/pages/order/detail?id=' + order.id
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.order-list {
  min-height: 100vh;
  background: #f5f5f5;
}

.tabs {
  display: flex;
  background: #fff;
  border-bottom: 1rpx solid #eee;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666;
  position: relative;

  &.active {
    color: #ff6b35;
    font-weight: bold;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 48rpx;
      height: 4rpx;
      background: #ff6b35;
      border-radius: 2rpx;
    }
  }
}

.order-items {
  padding: 20rpx 24rpx;
}

.order-card {
  background: #fff;
  border-radius: 12rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.order-id {
  font-size: 24rpx;
  color: #999;
}

.order-status {
  font-size: 26rpx;
  font-weight: bold;
}

.status-1 { color: #ff9900; }
.status-2 { color: #07c160; }
.status-3 { color: #1989fa; }
.status-5 { color: #ee0a24; }

.order-product {
  display: flex;
  padding: 16rpx 24rpx;
}

.product-image {
  width: 140rpx;
  height: 140rpx;
  border-radius: 8rpx;
  flex-shrink: 0;
  background: #f5f5f5;
}

.product-info {
  flex: 1;
  margin-left: 16rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.product-name {
  font-size: 26rpx;
  color: #333;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12rpx;
}

.product-price {
  font-size: 28rpx;
  color: #ff6b35;
  font-weight: bold;
}

.product-qty {
  font-size: 24rpx;
  color: #999;
}

.order-footer {
  display: flex;
  justify-content: flex-end;
  padding: 16rpx 24rpx;
  border-top: 1rpx solid #f5f5f5;
}

.order-total {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}
</style>
