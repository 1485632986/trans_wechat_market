<template>
  <view class="customer-service">
    <view class="service-header">
      <u-icon name="kefu-ermai" size="80" color="#ff6b35" />
      <text class="service-title">联系客服</text>
      <text class="service-desc">如您有任何问题，请联系在线客服</text>
    </view>

    <view class="service-options">
      <button class="service-btn" open-type="contact">
        <u-icon name="chat" size="40" color="#07c160" />
        <text class="btn-text">在线客服</text>
        <text class="btn-desc">工作时间 9:00 - 18:00</text>
      </button>

      <view class="service-btn" @click="callPhone">
        <u-icon name="phone" size="40" color="#1989fa" />
        <text class="btn-text">电话客服</text>
        <text class="btn-desc">400-123-4567</text>
      </view>
    </view>

    <view class="faq-section">
      <text class="faq-title">常见问题</text>
      <view class="faq-list">
        <view class="faq-item" v-for="(item, idx) in faqs" :key="idx" @click="toggleFaq(idx)">
          <view class="faq-question">
            <text>{{ item.question }}</text>
            <u-icon :name="item.open ? 'arrow-up' : 'arrow-down'" size="24" color="#999" />
          </view>
          <view v-if="item.open" class="faq-answer">
            <text>{{ item.answer }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      faqs: [
        { question: '如何查看订单物流？', answer: '进入"我的订单"，找到对应订单点击"查看物流"即可。', open: false },
        { question: '如何申请退款？', answer: '在"我的订单"中找到对应订单，点击"申请退款"，填写退款原因后提交。', open: false },
        { question: '优惠券如何使用？', answer: '在结算页面选择可用优惠券，系统会自动抵扣相应金额。', open: false }
      ]
    }
  },
  methods: {
    callPhone() {
      uni.makePhoneCall({
        phoneNumber: '400-123-4567',
        fail: function() {}
      })
    },
    toggleFaq(idx) {
      this.$set(this.faqs[idx], 'open', !this.faqs[idx].open)
    }
  }
}
</script>

<style lang="scss" scoped>
.customer-service {
  min-height: 100vh;
  background: #f5f5f5;
}

.service-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 0 40rpx;
  background: #fff;
}

.service-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  margin-top: 16rpx;
}

.service-desc {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.service-options {
  padding: 24rpx;
}

.service-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 20rpx;
  border: none;
  line-height: 1.5;

  &::after {
    display: none;
  }
}

.btn-text {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
  margin-top: 12rpx;
}

.btn-desc {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.faq-section {
  padding: 0 24rpx 24rpx;
}

.faq-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 16rpx;
}

.faq-list {
  background: #fff;
  border-radius: 12rpx;
  overflow: hidden;
}

.faq-item {
  border-bottom: 1rpx solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx;
  font-size: 28rpx;
  color: #333;
}

.faq-answer {
  padding: 0 24rpx 24rpx;
  font-size: 26rpx;
  color: #666;
  line-height: 1.6;
}
</style>
