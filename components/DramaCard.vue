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
}

.drama-cover {
  width: 100%;
  height: 300rpx;
  border-radius: 10rpx;
  margin-bottom: 10rpx;
}

.drama-info {
  display: flex;
  flex-direction: column;
}

.drama-title {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 5rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drama-meta {
  font-size: 20rpx;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>