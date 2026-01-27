<template>
  <view class="discover-container">
    <view class="discover-header">
      <text class="discover-title">发现</text>
    </view>
    <view class="discover-content">
      <!-- Swiper组件 -->
      <swiper
        class="swiper"
        :current="current"
        :autoplay="autoplay"
        :interval="interval"
        :duration="duration"
        :circular="circular"
        :vertical="vertical"
        :indicator-dots="indicatorDots"
        :indicator-color="indicatorColor"
        :indicator-active-color="indicatorActiveColor"
        :previous-margin="previousMargin"
        :next-margin="nextMargin"
        :display-multiple-items="displayMultipleItems"
        :skip-hidden-item-layout="skipHiddenItemLayout"
        :easing-function="easingFunction"
        @change="onSwiperChange"
        @transition="onSwiperTransition"
        @animationfinish="onSwiperAnimationFinish"
      >
        <swiper-item v-for="(item, index) in swiperItems" :key="index">
          <view class="swiper-item" :style="{ backgroundColor: item.color }">
            <text class="swiper-item-text">{{ item.text }}</text>
            <text class="swiper-item-info">index: {{ index }}</text>
            <text class="swiper-item-info">SwiperIndex: {{ getSwiperIndex() }}</text>
            <text class="swiper-item-info">OriginIndex: {{ getOriginIndex(index) }}</text>
            <text class="swiper-item-info">Current: {{ current }}</text>
          </view>
        </swiper-item>
      </swiper>
      
      <!-- 视频Swiper -->
      <view class="section">
        <text class="section-title">视频Swiper</text>
        <swiper
          class="swiper video-swiper"
          :current="videoCurrent"
          :autoplay="videoAutoplay"
          :interval="videoInterval"
          :duration="videoDuration"
          :circular="videoCircular"
          :vertical="videoVertical"
          :indicator-dots="videoIndicatorDots"
          @change="onVideoSwiperChange"
          @transition="onVideoSwiperTransition"
          @animationfinish="onVideoSwiperAnimationFinish"
        >
          <swiper-item v-for="(item, index) in videoSwiperItems" :key="index">
            <view class="video-swiper-item">
              <!-- 视频组件 -->
              <video
                v-if="index === videoCurrent"
                :id="'video-' + item.id"
                :src="item.videoUrl"
                controls
                autoplay="false"
                :loop="false"
                :muted="false"
                object-fit="fill"
                style="width: 100%; height: 200rpx;"
              />
              <view v-else class="video-placeholder">
                <text>视频 {{ item.id }}</text>
              </view>
              <!-- 视频信息 -->
              <text class="video-item-title">{{ item.title }}</text>
              <!-- 索引信息 -->
              <text class="swiper-item-info">index: {{ index }}</text>
              <text class="swiper-item-info">videoSwiperIndex: {{ videoSwiperIndex }}</text>
              <text class="swiper-item-info">VideoOriginIndex: {{ getVideoOriginIndex(index) }}</text>
              <text class="swiper-item-info">Current: {{ videoCurrent }}</text>
            </view>
          </swiper-item>
        </swiper>
      </view>
      
      <!-- Swiper控制区域 -->
      <view class="control-section">
        <text class="section-title">Swiper控制</text>
        <view class="control-group">
          <text class="control-label">普通Swiper Current:</text>
          <input type="number" v-model="inputCurrent" placeholder="输入0-2" class="control-input" />
          <button @click="setCurrent" class="control-button">确定</button>
        </view>
        <view class="control-group">
          <text class="control-label">视频Swiper Current:</text>
          <input type="number" v-model="inputVideoCurrent" placeholder="输入0-2" class="control-input" />
          <button @click="setVideoCurrent" class="control-button">确定</button>
        </view>
      </view>
      
    </view>
  </view>
</template>

<script>
import {API_BASE_URL} from "../../api";

export default {
  data() {
    return {
      // Swiper属性
      current: 0,
      autoplay: false,
      interval: 3000,
      duration: 500,
      circular: true,
      vertical: false,
      indicatorDots: true,
      indicatorColor: "rgba(0, 0, 0, .3)",
      indicatorActiveColor: "#007aff",
      previousMargin: "0px",
      nextMargin: "0px",
      displayMultipleItems: 1,
      skipHiddenItemLayout: false,
      easingFunction: "default",
      
      // 原始数据（20个item）
      originDatas: [],
      
      // Swiper显示数据（只显示3个item）
      swiperItems: [],
      
      // 当前在originDatas中的索引
      originIndex: 0,
      
      // 当前在swiperItems中的索引（0/1/2）
      swiperIndex: 0,

      dramaId: 1,

      // 视频Swiper属性
      videoCurrent: 0,
      videoAutoplay: false,
      videoInterval: 3000,
      videoDuration: 500,
      videoCircular: true,
      videoVertical: false,
      videoIndicatorDots: true,


      originVideoDatas: [],

      // 视频Swiper显示数据（只显示3个item）
      videoSwiperItems: [],
      
      // 当前在originVideoDatas中的索引
      videoOriginIndex: 0,
      
      // 当前在videoSwiperItems中的索引（0/1/2）
      videoSwiperIndex: 0,
      
      // 控制输入框
      inputCurrent: '',
      inputVideoCurrent: ''
    }
  },
  onLoad() {
    this.generateOriginDatas();
    this.initSwiperItems();
    this.loadOriginVideoDatas();

    this.logSwiperProps('初始化');
  },
  methods: {

    // 初始化swiperItems（显示3个item：当前、上一、下一）
    initSwiperItems() {
      const videoList = [];
      videoList[this.swiperIndex] = this.originDatas[this.originIndex];
      const prevOriginIndex = this.originIndex - 1 === -1 ? this.originDatas.length - 1 : this.originIndex - 1;
      const prevSwiperIndex = this.swiperIndex - 1 === -1 ? 2 : this.swiperIndex - 1;
      videoList[prevSwiperIndex] = this.originDatas[prevOriginIndex];
      const nextOriginIndex = this.originIndex + 1 === this.originDatas.length ? 0 : this.originIndex + 1;
      const nextSwiperIndex = this.swiperIndex + 1 === 3 ? 0 : this.swiperIndex + 1;
      videoList[nextSwiperIndex] = this.originDatas[nextOriginIndex];
      
      this.swiperItems = videoList;
      console.log('初始化swiperItems:', this.swiperItems);
    },

    // Swiper切换事件  只有当成功切换并且current也成功更新了才会触发
    onSwiperChange(e) {
      const newIndex = e.detail.current;
      const originDatasLength = this.originDatas.length;
      if (originDatasLength === 0) return;

      // 判断滑动方向：向下滑（下一集）
      if (this.swiperIndex - newIndex === 2 || this.swiperIndex - newIndex === -1) {
        this.originIndex = this.originIndex + 1 === originDatasLength ? 0 : this.originIndex + 1;
        this.swiperIndex = this.swiperIndex + 1 === 3 ? 0 : this.swiperIndex + 1;
      }
      // 向上滑（上一集）
      else if (this.swiperIndex - newIndex === -2 || this.swiperIndex - newIndex === 1) {
        this.originIndex = this.originIndex - 1 === -1 ? originDatasLength - 1 : this.originIndex - 1;
        this.swiperIndex = this.swiperIndex - 1 === -1 ? 2 : this.swiperIndex - 1;
      }

      // 更新轮播索引
      this.current = newIndex;
      // 重新初始化3个渲染用item
      this.initSwiperItems();
      
      console.log('[Swiper Change] 切换事件:', e.detail);
      console.log('[Swiper Change] originIndex:', this.originIndex, 'swiperIndex:', this.swiperIndex);
      console.log('[Swiper Change] 当前originDatas数据:', this.originDatas[this.originIndex]);
      this.logSwiperProps('切换');
    },

    // 获取swiper item对应的originIndex
    getOriginIndex(swiperIndex) {
      if (swiperIndex === this.swiperIndex) {
        return this.originIndex;
      } else if (swiperIndex === (this.swiperIndex + 1) % 3) {
        return (this.originIndex + 1) % this.originDatas.length;
      } else {
        return (this.originIndex - 1 + this.originDatas.length) % this.originDatas.length;
      }
    },
    getSwiperIndex() {
      return this.swiperIndex;
    },

    // 打印Swiper属性
    logSwiperProps(event) {
      console.log(`[Swiper ${event}] 属性变化:`, {
        current: this.current,
        autoplay: this.autoplay,
        interval: this.interval,
        duration: this.duration,
        circular: this.circular,
        vertical: this.vertical,
        indicatorDots: this.indicatorDots,
        indicatorColor: this.indicatorColor,
        indicatorActiveColor: this.indicatorActiveColor,
        previousMargin: this.previousMargin,
        nextMargin: this.nextMargin,
        displayMultipleItems: this.displayMultipleItems,
        skipHiddenItemLayout: this.skipHiddenItemLayout,
        easingFunction: this.easingFunction,
        originIndex: this.originIndex,
        swiperIndex: this.swiperIndex
      });
    },

    // 生成随机颜色
    generateRandomColor() {
      const letters = '0123456789ABCDEF';
      let color = '#';
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    },

    // 生成20个原始数据
    generateOriginDatas() {
      this.originDatas = [];
      for (let i = 0; i < 35; i++) {
        this.originDatas.push({
          text: `Item ${i + 1}`,
          color: this.generateRandomColor()
        });
      }
      console.log('生成的originDatas:', this.originDatas);
    },

    // Swiper过渡事件
    onSwiperTransition(e) {
      // this.transitionInfo = e.detail;
      // console.log('[Swiper Transition] 过渡事件:', e.detail);
    },
    
    // Swiper动画结束事件
    onSwiperAnimationFinish(e) {
      console.log('[Swiper AnimationFinish] 动画结束事件:', e.detail);
      this.logSwiperProps('动画结束');
    },

    loadOriginVideoDatas() {
      uni.request({
        url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
        method: 'GET',
        success: (res) => {
          console.log('剧集列表请求成功:', res);
          this.originVideoDatas = res.data.data;
          this.initVideoSwiperItems();
          console.log('剧集列表:', this.originVideoDatas);
        },
        fail: (err) => {
          console.log('剧集列表请求失败:', err);
        }
      });
    },

    // 初始化视频swiperItems（显示3个item：当前、上一、下一）
    initVideoSwiperItems() {
      const videoList = [];
      videoList[this.videoSwiperIndex] = this.originVideoDatas[this.videoOriginIndex];
      const prevOriginIndex = this.videoOriginIndex - 1 === -1 ? this.originVideoDatas.length - 1 : this.videoOriginIndex - 1;
      const prevSwiperIndex = this.videoSwiperIndex - 1 === -1 ? 2 : this.videoSwiperIndex - 1;
      videoList[prevSwiperIndex] = this.originVideoDatas[prevOriginIndex];
      const nextOriginIndex = this.videoOriginIndex + 1 === this.originVideoDatas.length ? 0 : this.videoOriginIndex + 1;
      const nextSwiperIndex = this.videoSwiperIndex + 1 === 3 ? 0 : this.videoSwiperIndex + 1;
      videoList[nextSwiperIndex] = this.originVideoDatas[nextOriginIndex];
      
      this.videoSwiperItems = videoList;
      console.log('初始化videoSwiperItems:', this.videoSwiperItems);
    },
    
    // 视频Swiper切换事件
    onVideoSwiperChange(e) {
      const newIndex = e.detail.current;
      const originVideoDatasLength = this.originVideoDatas.length;
      if (originVideoDatasLength === 0) return;

      // 判断滑动方向：向下滑（下一集）
      if (this.videoSwiperIndex - newIndex === 2 || this.videoSwiperIndex - newIndex === -1) {
        this.videoOriginIndex = this.videoOriginIndex + 1 === originVideoDatasLength ? 0 : this.videoOriginIndex + 1;
        this.videoSwiperIndex = this.videoSwiperIndex + 1 === 3 ? 0 : this.videoSwiperIndex + 1;
      }
      // 向上滑（上一集）
      else if (this.videoSwiperIndex - newIndex === -2 || this.videoSwiperIndex - newIndex === 1) {
        this.videoOriginIndex = this.videoOriginIndex - 1 === -1 ? originVideoDatasLength - 1 : this.videoOriginIndex - 1;
        this.videoSwiperIndex = this.videoSwiperIndex - 1 === -1 ? 2 : this.videoSwiperIndex - 1;
      }

      // 更新轮播索引
      this.videoCurrent = newIndex;
      // 重新初始化3个渲染用item
      this.initVideoSwiperItems();
      
      console.log('[Video Swiper Change] 切换事件:', e.detail);
      console.log('[Video Swiper Change] videoOriginIndex:', this.videoOriginIndex, 'videoSwiperIndex:', this.videoSwiperIndex);
      console.log('[Video Swiper Change] 当前originVideoDatas数据:', this.originVideoDatas[this.videoOriginIndex]);
      this.logVideoSwiperProps('切换');
    },
    
    // 视频Swiper过渡事件
    onVideoSwiperTransition(e) {
      // console.log('[Video Swiper Transition] 过渡事件:', e.detail);
    },
    
    // 视频Swiper动画结束事件
    onVideoSwiperAnimationFinish(e) {
      console.log('[Video Swiper AnimationFinish] 动画结束事件:', e.detail);
      this.logVideoSwiperProps('动画结束');
    },
    
    // 获取视频swiper item对应的originIndex
    getVideoOriginIndex(swiperIndex) {
      if (swiperIndex === this.videoSwiperIndex) {
        return this.videoOriginIndex;
      } else if (swiperIndex === (this.videoSwiperIndex + 1) % 3) {
        return (this.videoOriginIndex + 1) % this.originVideoDatas.length;
      } else {
        return (this.videoOriginIndex - 1 + this.originVideoDatas.length) % this.originVideoDatas.length;
      }
    },
    
    // 打印视频Swiper属性
    logVideoSwiperProps(event) {
      console.log(`[Video Swiper ${event}] 属性变化:`, {
        videoCurrent: this.videoCurrent,
        videoAutoplay: this.videoAutoplay,
        videoInterval: this.videoInterval,
        videoDuration: this.videoDuration,
        videoCircular: this.videoCircular,
        videoVertical: this.videoVertical,
        videoIndicatorDots: this.videoIndicatorDots,
        videoOriginIndex: this.videoOriginIndex,
        videoSwiperIndex: this.videoSwiperIndex
      });
    },
    
    // 设置普通Swiper的Current值
    setCurrent() {
      const value = parseInt(this.inputCurrent);
      if (value >= 0 && value <= 2) {
        this.current = value;
        console.log('设置普通Swiper Current:', value);
      } else {
        uni.showToast({
          title: '请输入0-2之间的数字',
          icon: 'none'
        });
      }
    },
    
    // 设置视频Swiper的Current值
    setVideoCurrent() {
      const value = parseInt(this.inputVideoCurrent);
      if (value >= 0 && value <= 2) {
        this.videoCurrent = value;
        console.log('设置视频Swiper Current:', value);
      } else {
        uni.showToast({
          title: '请输入0-2之间的数字',
          icon: 'none'
        });
      }
    }
  }
}
</script>

<style>
.discover-container {
  width: 100%;
  height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.discover-header {
  padding: 20rpx;
  background-color: #fff;
  border-bottom: 1rpx solid #eee;
}

.discover-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.discover-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20rpx;
}

/* 通用section样式 */
.section {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
  padding-left: 10rpx;
  border-left: 4rpx solid #007aff;
}

/* Swiper样式 */
.swiper {
  width: 100%;
  height: 45vh;
  margin-bottom: 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  overflow: hidden;
}

/* 视频Swiper样式 */
.video-swiper {
  height: 45vh;
}

.video-swiper-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
  box-sizing: border-box;
  background-color: #f5f5f5;
}

.video-item-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin: 15rpx 0;
  text-align: center;
}

/* 控制区域样式 */
.control-section {
  margin-bottom: 30rpx;
  padding: 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.control-group {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  flex-wrap: wrap;
}

.control-label {
  font-size: 26rpx;
  color: #333;
  margin-right: 15rpx;
  min-width: 200rpx;
}

.control-input {
  flex: 1;
  height: 60rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  padding: 0 15rpx;
  font-size: 26rpx;
  margin-right: 15rpx;
  margin-bottom: 10rpx;
}

.control-button {
  height: 60rpx;
  padding: 0 30rpx;
  background-color: #007aff;
  color: white;
  border: none;
  border-radius: 8rpx;
  font-size: 26rpx;
  margin-bottom: 10rpx;
}

.control-button:hover {
  background-color: #0066cc;
}

.swiper-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40rpx;
  box-sizing: border-box;
}

.swiper-item-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.swiper-item-info {
  font-size: 26rpx;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.7);
  background-color: rgba(255, 255, 255, 0.8);
  padding: 10rpx 18rpx;
  border-radius: 20rpx;
  backdrop-filter: blur(10rpx);
  margin-bottom: 12rpx;
  display: block;
  text-align: center;
  max-width: 300rpx;
  transition: all 0.3s ease;
}

.swiper-item-info:hover {
  background-color: rgba(255, 255, 255, 0.9);
  transform: translateY(-2rpx);
}

/* Swiper信息样式 */
.swiper-info {
  flex: 1;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  overflow-y: auto;
  margin-top: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  border: 1rpx solid #f0f0f0;
}

.info-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 25rpx;
  padding-bottom: 15rpx;
  border-bottom: 2rpx solid #f0f0f0;
  display: flex;
  align-items: center;
}

.info-title::before {
  content: "";
  display: inline-block;
  width: 8rpx;
  height: 28rpx;
  background-color: #007aff;
  border-radius: 4rpx;
  margin-right: 12rpx;
}

.info-item {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 18rpx;
  line-height: 40rpx;
  display: flex;
  justify-content: space-between;
  padding: 0 10rpx;
  border-radius: 8rpx;
  transition: all 0.3s ease;
}

.info-item:hover {
  background-color: #f8f8f8;
  padding-left: 20rpx;
}

.info-item span:first-child {
  font-weight: 500;
  color: #555;
}

.info-item span:last-child {
  color: #007aff;
  font-weight: bold;
}

/* 滚动条样式 */
.swiper-info::-webkit-scrollbar {
  width: 6rpx;
}

.swiper-info::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3rpx;
}

.swiper-info::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3rpx;
}

.swiper-info::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>