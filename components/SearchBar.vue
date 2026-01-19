<template>
  <view class="search-bar">
    <view class="search-input">
      <text class="search-icon">🔍</text>
      <input 
        type="text" 
        v-model="inputValue"
        :placeholder="placeholder"
        class="input"
        @input="handleInput"
        @confirm="handleSearch"
      />
    </view>
    <button class="search-btn" @click="handleSearch">{{ buttonText }}</button>
  </view>
</template>

<script>
export default {
  name: 'SearchBar',
  props: {
    value: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: '搜索'
    },
    buttonText: {
      type: String,
      default: '搜索'
    }
  },
  data() {
    return {
      inputValue: this.value
    };
  },
  watch: {
    value: {
      handler(newValue) {
        this.inputValue = newValue;
      },
      immediate: true
    }
  },
  methods: {
    handleInput() {
      this.$emit('input', this.inputValue);
    },
    handleSearch() {
      this.$emit('search', this.inputValue);
    }
  }
};
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.search-input {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 25rpx;
  padding: 0 20rpx;
  height: 60rpx;
  margin-right: 10rpx;
}

.search-icon {
  font-size: 24rpx;
  margin-right: 10rpx;
  color: #999;
}

.input {
  flex: 1;
  height: 100%;
  font-size: 28rpx;
  background-color: transparent;
}

.search-btn {
  width: 100rpx;
  height: 60rpx;
  line-height: 60rpx;
  text-align: center;
  background-color: #007AFF;
  color: white;
  border-radius: 25rpx;
  font-size: 28rpx;
}
</style>