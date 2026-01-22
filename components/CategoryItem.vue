<template>
  <view class="category-item" @click="handleClick">
    <view class="category-icon">{{ category.icon }}</view>
    <text class="category-name">{{ category.name }}</text>
  </view>
</template>

<script>
export default {
  name: 'CategoryItem',
  props: {
    category: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleClick() {
      this.$emit('click', this.category);
    }
  }
};
</script>

<style scoped>
.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 18rpx 28rpx;
  margin-right: 20rpx;
  border-radius: 12rpx;
  transition: all 0.3s ease;
  background-color: #fff;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
}

.category-item:active {
  transform: translateY(2rpx);
  box-shadow: 0 1rpx 4rpx rgba(0,0,0,0.05);
}

.category-item.active {
  background-color: #8a9fd1;
  color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(138, 159, 209, 0.3);
}

.category-icon {
  font-size: 60rpx;
  margin-bottom: 12rpx;
}

.category-name {
  font-size: 24rpx;
  color: #4a4a4a;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-item.active .category-name {
  color: #fff;
}
</style>