<script>
export default {
  onLaunch() {},
  onShow() {},
  onHide() {}
}
</script>

<style lang="scss">
@import 'uview-ui/index.scss';

page {
  background-color: #f5f5f5;
  font-size: 28rpx;
  color: #333;
}

.container {
  padding: 20rpx;
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
