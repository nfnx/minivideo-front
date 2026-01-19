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
  padding: 20rpx 0;
  background-color: #333;
  border-radius: 10rpx;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.episode-item.current {
  background-color: #007AFF;
}

.episode-item.watched {
  background-color: #4CAF50;
}

.episode-number {
  font-size: 28rpx;
  font-weight: bold;
  color: white;
}

.episode-title {
  font-size: 20rpx;
  color: #ccc;
  margin-top: 5rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.episode-status {
  font-size: 18rpx;
  color: #999;
  margin-top: 5rpx;
  display: block;
}
</style>