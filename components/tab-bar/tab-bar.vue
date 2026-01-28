<template>
  <view class="tab-bar" :class="{ 'watch-mode': currentIndex === 2 }">
    <view 
      v-for="(item, index) in tabList" 
      :key="index"
      class="tab-item"
      :class="{ active: currentIndex === index }"
      @click="switchTab(index)"
    >
      <text class="tab-text">{{ item.text }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'tab-bar',
  props: {
    currentIndex: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tabList: [
        { text: '首页', path: '/pages/index/index' },
        { text: '分类', path: '/pages/category/category' },
        { text: '看剧', path: '/pages/watch/watch' },
        { text: '搜索', path: '/pages/search/search' },
        { text: '我的', path: '/pages/profile/profile' }
      ]
    }
  },
  methods: {
    switchTab(index) {
      if (index === this.currentIndex) return
      
      const path = this.tabList[index].path
      uni.redirectTo({ url: path })
    }
  }
}
</script>

<style scoped>
.tab-bar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 120rpx;
  background-color: #FFFFFF;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 999;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  flex: 1;
  height: 100%;
  cursor: pointer;
  padding-top: 10rpx;
}

.tab-text {
  font-size: 29rpx;
  color: #999999;
  transition: all 0.3s ease;
}

.tab-item.active .tab-text {
  color: #000000;
  font-weight: bold;
}

/* 看剧模式样式 */
.watch-mode {
  background-color: #110d0d;
}

.watch-mode .tab-text {
  color: #666666;
}

.watch-mode .tab-item.active .tab-text {
  color: #FFFFFF;
  font-weight: bold;
}
</style>