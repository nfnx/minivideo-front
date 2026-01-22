<template>
  <view 
    class="episode-item"
    :class="{ 'current': isCurrent, 'watched': episode.watched }"
    @click="handleClick"
  >
    <text class="episode-number">{{ episode.episodeNumber }}</text>
    <text class="episode-title" v-if="episode.title">{{ episode.title }}</text>
    <text class="episode-status" v-if="episode.status">{{ episode.status }}</text>
  </view>
</template>

<script>
export default {
  name: 'EpisodeItem',
  props: {
    episode: {
      type: Object,
      required: true
    },
    isCurrent: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    handleClick() {
      this.$emit('click', this.episode.episodeNumber);
    }
  }
};
</script>

<style scoped>
.episode-item {
  width: 100%;
  padding: 20rpx 16rpx;
  background-color: #f5f5f5;
  border-radius: 10rpx;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 6rpx rgba(0,0,0,0.05);
  margin-bottom: 12rpx;
}

.episode-item:active {
  transform: translateY(2rpx);
  box-shadow: 0 1rpx 3rpx rgba(0,0,0,0.05);
}

.episode-item.current {
  background-color: #8a9fd1;
  color: white;
  box-shadow: 0 4rpx 12rpx rgba(138, 159, 209, 0.3);
}

.episode-item.watched {
  background-color: #a8c686;
  color: white;
  box-shadow: 0 4rpx 12rpx rgba(168, 198, 134, 0.3);
}

.episode-number {
  font-size: 28rpx;
  font-weight: 600;
  color: #4a4a4a;
}

.episode-item.current .episode-number,
.episode-item.watched .episode-number {
  color: white;
}

.episode-title {
  font-size: 20rpx;
  color: #9a9a9a;
  margin-top: 5rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.episode-item.current .episode-title,
.episode-item.watched .episode-title {
  color: rgba(255, 255, 255, 0.9);
}

.episode-status {
  font-size: 18rpx;
  color: #9a9a9a;
  margin-top: 5rpx;
  display: block;
}

.episode-item.current .episode-status,
.episode-item.watched .episode-status {
  color: rgba(255, 255, 255, 0.8);
}
</style>