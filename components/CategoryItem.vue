<template>
  <view class="category-item" @click="handleClick">
    <image :src="getCategoryIcon(category.name)" class="category-icon" mode="aspectFit"></image>
    <text class="category-name">{{ category.name.substring(0, 3) }}</text>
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
    },
    
    // 获取分类图标路径
    getCategoryIcon(categoryName) {
      // 定义分类名称到图标文件名的映射
      const iconMap = {
        '动作': '动作.png',
        '古装': '古装 汉服 - 袄裙.png',
        '奇幻': '奇幻.png',
        '悬疑': '悬疑.png',
        '喜剧': '爆笑喜剧.png',
        '爱情': '爱情，情侣.png',
        '科幻': '科幻.png',
        '记录片': '记录片.png',
        '都市': '都市.png'
      };
      
      // 获取图标文件名，如果没有匹配的则使用默认图标
      const iconFileName = iconMap[categoryName.substring(0, 3)] || '动作.png';
      return `/static/categories/${iconFileName}`;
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
  width: 60rpx;
  height: 60rpx;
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