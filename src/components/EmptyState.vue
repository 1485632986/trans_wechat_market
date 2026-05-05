<template>
  <view class="empty-state">
    <image class="empty-icon" src="/static/images/empty.png" mode="aspectFit" />
    <text class="empty-text">{{ text }}</text>
    <view v-if="showButton" class="empty-button" @click="$emit('action')">
      <text>{{ buttonText }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'EmptyState',
  props: {
    text: {
      type: String,
      default: '暂无数据'
    },
    showButton: {
      type: Boolean,
      default: false
    },
    buttonText: {
      type: String,
      default: '去看看'
    }
  }
}
</script>

<style lang="scss" scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 0;
}

.empty-icon {
  width: 200rpx;
  height: 200rpx;
  opacity: 0.6;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
  margin-top: 24rpx;
}

.empty-button {
  margin-top: 32rpx;
  padding: 16rpx 48rpx;
  background: #ff6b35;
  border-radius: 40rpx;
  color: #fff;
  font-size: 28rpx;
}
</style>
