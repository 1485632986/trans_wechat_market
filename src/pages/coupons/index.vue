<template>
  <view class="coupons">
    <view class="tabs">
      <view
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-item"
        :class="{ active: currentTab === tab.value }"
        @click="currentTab = tab.value"
      >
        <text>{{ tab.label }}</text>
      </view>
    </view>

    <view v-if="filteredList.length" class="coupon-list">
      <view
        v-for="item in filteredList"
        :key="item.id"
        class="coupon-card"
        :class="{ disabled: item.status !== 1 }"
      >
        <view class="coupon-left">
          <text class="coupon-value" v-if="item.type === 'reduce'">
            <text class="value-symbol">¥</text>{{ item.value }}
          </text>
          <text class="coupon-value" v-else>
            {{ item.value / 10 }}<text class="value-symbol">折</text>
          </text>
          <text class="coupon-condition">满{{ item.minAmount }}可用</text>
        </view>
        <view class="coupon-right">
          <text class="coupon-name">{{ item.name }}</text>
          <text class="coupon-expire">有效期至 {{ item.expireTime }}</text>
          <view v-if="item.status === 1" class="coupon-btn" @click="useCoupon(item)">去使用</view>
          <text v-else class="coupon-status">{{ item.statusText }}</text>
        </view>
      </view>
    </view>

    <EmptyState v-else text="暂无卡券" />
  </view>
</template>

<script>
import { getCoupons } from '@/api/user'
import EmptyState from '@/components/EmptyState.vue'

export default {
  components: { EmptyState },
  data() {
    return {
      tabs: [
        { label: '可使用', value: 1 },
        { label: '已使用', value: 2 },
        { label: '已过期', value: 3 }
      ],
      currentTab: 1,
      list: []
    }
  },
  computed: {
    filteredList() {
      var self = this
      return this.list.filter(function(item) { return item.status === self.currentTab })
    }
  },
  onLoad() {
    this.loadCoupons()
  },
  methods: {
    async loadCoupons() {
      try {
        var res = await getCoupons()
        this.list = (res.data && res.data.records) || []
      } catch (e) {}
    },
    useCoupon() {
      uni.switchTab({ url: '/pages/index/index' })
    }
  }
}
</script>

<style lang="scss" scoped>
.coupons {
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

.coupon-list {
  padding: 20rpx 24rpx;
}

.coupon-card {
  display: flex;
  background: #fff;
  border-radius: 12rpx;
  margin-bottom: 20rpx;
  overflow: hidden;

  &.disabled {
    opacity: 0.6;
  }
}

.coupon-left {
  width: 220rpx;
  background: linear-gradient(135deg, #ff6b35, #ff9900);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24rpx;
}

.coupon-value {
  font-size: 48rpx;
  color: #fff;
  font-weight: bold;
}

.value-symbol {
  font-size: 24rpx;
}

.coupon-condition {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.coupon-right {
  flex: 1;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.coupon-name {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.coupon-expire {
  font-size: 22rpx;
  color: #999;
  margin-top: 8rpx;
}

.coupon-btn {
  align-self: flex-end;
  margin-top: 12rpx;
  padding: 8rpx 24rpx;
  border: 1rpx solid #ff6b35;
  border-radius: 24rpx;
  font-size: 24rpx;
  color: #ff6b35;
}

.coupon-status {
  font-size: 24rpx;
  color: #999;
  align-self: flex-end;
  margin-top: 12rpx;
}
</style>
