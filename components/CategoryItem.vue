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
  padding: 20rpx;
}

.category-icon {
  font-size: 60rpx;
  margin-bottom: 10rpx;
}

.category-name {
  font-size: 24rpx;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>