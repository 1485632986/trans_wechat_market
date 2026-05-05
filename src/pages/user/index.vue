<template>
  <view class="user">
    <view class="user-header" @click="goLogin">
      <image class="avatar" :src="userInfo ? userInfo.avatar : '/static/images/avatar-default.png'" mode="aspectFill" />
      <view class="user-meta">
        <text class="nickname">{{ userInfo ? userInfo.nickname : '点击登录' }}</text>
        <text v-if="userInfo && userInfo.phone" class="phone">{{ userInfo.phone }}</text>
      </view>
      <u-icon name="arrow-right" size="32" color="#999" />
    </view>

    <view class="order-section">
      <view class="section-header">
        <text class="section-title">我的订单</text>
        <view class="section-link" @click="goOrderList(-1)">
          <text>全部订单</text>
          <u-icon name="arrow-right" size="24" color="#999" />
        </view>
      </view>
      <view class="order-tabs">
        <view class="order-tab" @click="goOrderList(1)">
          <u-icon name="wallet" size="48" color="#ff6b35" />
          <text class="tab-text">待付款</text>
        </view>
        <view class="order-tab" @click="goOrderList(2)">
          <u-icon name="checkmark-circle" size="48" color="#07c160" />
          <text class="tab-text">已付款</text>
        </view>
        <view class="order-tab" @click="goOrderList(3)">
          <u-icon name="car" size="48" color="#1989fa" />
          <text class="tab-text">已发货</text>
        </view>
        <view class="order-tab" @click="goOrderList(5)">
          <u-icon name="reload" size="48" color="#ff9900" />
          <text class="tab-text">退款</text>
        </view>
      </view>
    </view>

    <view class="menu-list">
      <view class="menu-item" @click="goPage('/pages/favorites/index')">
        <u-icon name="heart" size="40" color="#ff6b35" />
        <text class="menu-text">我的收藏</text>
        <u-icon name="arrow-right" size="28" color="#ccc" />
      </view>
      <view class="menu-item" @click="goPage('/pages/coupons/index')">
        <u-icon name="coupon" size="40" color="#ff9900" />
        <text class="menu-text">我的卡券</text>
        <u-icon name="arrow-right" size="28" color="#ccc" />
      </view>
      <view class="menu-item" @click="goPage('/pages/customer-service/index')">
        <u-icon name="kefu-ermai" size="40" color="#1989fa" />
        <text class="menu-text">我的客服</text>
        <u-icon name="arrow-right" size="28" color="#ccc" />
      </view>
    </view>
  </view>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState('user', ['userInfo'])
  },
  onShow() {
    if (this.$store.state.user.token && !this.userInfo) {
      this.$store.dispatch('user/fetchProfile')
    }
  },
  methods: {
    goLogin() {
      if (!this.userInfo) {
        this.$store.dispatch('user/login').catch(() => {
          uni.showToast({ title: '登录失败', icon: 'none' })
        })
      }
    },
    goOrderList(tab) {
      uni.navigateTo({
        url: `/pages/order/list?tab=${tab}`
      })
    },
    goPage(url) {
      uni.navigateTo({ url })
    }
  }
}
</script>

<style lang="scss" scoped>
.user {
  min-height: 100vh;
  background: #f5f5f5;
}

.user-header {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #ff6b35, #ff9900);
  padding: 60rpx 32rpx 40rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.5);
  background: #eee;
}

.user-meta {
  flex: 1;
  margin-left: 24rpx;
}

.nickname {
  font-size: 34rpx;
  color: #fff;
  font-weight: bold;
  display: block;
}

.phone {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
  display: block;
}

.order-section {
  background: #fff;
  margin: 20rpx 24rpx;
  border-radius: 16rpx;
  padding: 24rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.section-link {
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #999;
}

.order-tabs {
  display: flex;
  justify-content: space-around;
}

.order-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tab-text {
  font-size: 24rpx;
  color: #666;
  margin-top: 8rpx;
}

.menu-list {
  background: #fff;
  margin: 20rpx 24rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 24rpx;
  border-bottom: 1rpx solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  margin-left: 16rpx;
}
</style>
