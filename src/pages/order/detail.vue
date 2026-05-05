<template>
  <view class="order-detail">
    <view v-if="order" class="order-content">
      <view class="status-section">
        <u-icon :name="statusIcon" size="60" :color="statusColor" />
        <text class="status-text">{{ order.statusText }}</text>
      </view>

      <view class="section-card">
        <view class="card-title">商品信息</view>
        <view v-for="(item, idx) in order.items" :key="idx" class="product-row">
          <image class="product-image" :src="item.image" mode="aspectFill" />
          <view class="product-info">
            <text class="product-name">{{ item.name }}</text>
            <view class="product-meta">
              <text class="product-price">¥{{ formatPrice(item.price) }}</text>
              <text class="product-qty">x{{ item.quantity }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="section-card">
        <view class="card-title">订单信息</view>
        <view class="info-row">
          <text class="info-label">订单编号</text>
          <text class="info-value">{{ order.id }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">下单时间</text>
          <text class="info-value">{{ order.createTime }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">订单金额</text>
          <text class="info-value highlight">¥{{ formatPrice(order.totalPrice) }}</text>
        </view>
      </view>

      <view v-if="order.status === 1" class="action-bar safe-area-bottom">
        <view class="action-btn cancel" @click="handleCancel">取消订单</view>
        <view class="action-btn pay" @click="handlePay">立即付款</view>
      </view>

      <view v-if="order.status === 3" class="action-bar safe-area-bottom">
        <view class="action-btn pay" @click="handleConfirm">确认收货</view>
      </view>

      <view v-if="order.status === 2" class="action-bar safe-area-bottom">
        <view class="action-btn cancel" @click="handleRefund">申请退款</view>
      </view>
    </view>

    <Loading :loading="loading" />
  </view>
</template>

<script>
import { getOrderDetail, cancelOrder as cancelOrderApi, confirmReceive as confirmReceiveApi, requestRefund as requestRefundApi } from '@/api/order'
import { formatPrice } from '@/utils/format'
import Loading from '@/components/Loading.vue'

export default {
  components: { Loading },
  data() {
    return {
      orderId: '',
      order: null,
      loading: false
    }
  },
  computed: {
    statusIcon() {
      var o = this.order
      if (!o) return 'info-circle'
      var map = { 1: 'wallet', 2: 'checkmark-circle', 3: 'car', 5: 'reload', 6: 'checkmark-circle' }
      return map[o.status] || 'info-circle'
    },
    statusColor() {
      var o = this.order
      if (!o) return '#999'
      var map = { 1: '#ff9900', 2: '#07c160', 3: '#1989fa', 5: '#ee0a24', 6: '#999' }
      return map[o.status] || '#999'
    }
  },
  onLoad(options) {
    this.orderId = options.id
    this.loadDetail()
  },
  methods: {
    formatPrice,
    async loadDetail() {
      this.loading = true
      try {
        var res = await getOrderDetail(this.orderId)
        this.order = res.data
      } catch (e) {} finally {
        this.loading = false
      }
    },
    handleCancel() {
      var self = this
      uni.showModal({
        title: '提示',
        content: '确定取消该订单？',
        success: function(res) {
          if (res.confirm) {
            cancelOrderApi(self.orderId).then(function() {
              uni.showToast({ title: '已取消', icon: 'success' })
              self.loadDetail()
            }).catch(function() {
              uni.showToast({ title: '操作失败', icon: 'none' })
            })
          }
        }
      })
    },
    handlePay() {
      uni.showToast({ title: '支付功能开发中', icon: 'none' })
    },
    handleConfirm() {
      var self = this
      uni.showModal({
        title: '提示',
        content: '确认已收到商品？',
        success: function(res) {
          if (res.confirm) {
            confirmReceiveApi(self.orderId).then(function() {
              uni.showToast({ title: '已确认收货', icon: 'success' })
              self.loadDetail()
            }).catch(function() {
              uni.showToast({ title: '操作失败', icon: 'none' })
            })
          }
        }
      })
    },
    handleRefund() {
      var self = this
      uni.showModal({
        title: '申请退款',
        content: '确定申请退款？',
        success: function(res) {
          if (res.confirm) {
            requestRefundApi(self.orderId, { reason: '用户主动退款' }).then(function() {
              uni.showToast({ title: '退款申请已提交', icon: 'success' })
              self.loadDetail()
            }).catch(function() {
              uni.showToast({ title: '操作失败', icon: 'none' })
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.order-detail {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.status-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48rpx 0;
  background: linear-gradient(135deg, #ff6b35, #ff9900);
}

.status-text {
  font-size: 34rpx;
  color: #fff;
  font-weight: bold;
  margin-top: 16rpx;
}

.section-card {
  background: #fff;
  margin: 20rpx 24rpx;
  border-radius: 12rpx;
  padding: 24rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.product-row {
  display: flex;
  margin-bottom: 16rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.product-image {
  width: 120rpx;
  height: 120rpx;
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
}

.product-meta {
  display: flex;
  justify-content: space-between;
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

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
}

.info-label {
  font-size: 26rpx;
  color: #999;
}

.info-value {
  font-size: 26rpx;
  color: #333;

  &.highlight {
    color: #ff6b35;
    font-weight: bold;
  }
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: flex-end;
  gap: 20rpx;
  padding: 16rpx 24rpx;
  background: #fff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.action-btn {
  padding: 16rpx 40rpx;
  border-radius: 40rpx;
  font-size: 28rpx;

  &.cancel {
    background: #f5f5f5;
    color: #666;
  }

  &.pay {
    background: #ff6b35;
    color: #fff;
  }
}
</style>
