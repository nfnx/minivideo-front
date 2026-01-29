<template>
  <view class="drama-card" @click="handleClick">
    <image :src="drama.cover" class="drama-cover" mode="aspectFill"></image>
    <view class="drama-info">
      <text class="drama-title">{{ drama.title }}</text>
      <text class="drama-meta" v-if="drama.category && drama.totalEpisodes">
        {{ drama.category }} | {{ drama.totalEpisodes }}集
      </text>
      <text class="drama-meta" v-else-if="drama.totalEpisodes">
        {{ drama.totalEpisodes }}集
      </text>
      <text class="drama-meta" v-if="drama.playCount">
        {{ drama.playCount }}次播放
      </text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'DramaCard',
  props: {
    drama: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleClick() {
      this.$emit('click', this.drama.id);
    }
  }
};
</script>

<style scoped>
.drama-card {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  background-color: #fff;
  border-radius: 12rpx;
  padding: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.drama-card:active {
  transform: translateY(2rpx);
  box-shadow: 0 1rpx 4rpx rgba(0,0,0,0.05);
}

.drama-cover {
  width: 100%;
  height: 360rpx;
  border-radius: 16rpx;
  margin-bottom: 12rpx;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.drama-card:hover .drama-cover {
  transform: scale(1.02);
}

.drama-info {
  display: flex;
  flex-direction: column;
}

.drama-title {
  font-size: 28rpx;
  font-weight: 600;
  margin-bottom: 6rpx;
  color: #4a4a4a;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.drama-meta {
  font-size: 20rpx;
  color: #9a9a9a;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 4rpx;
}
</style>