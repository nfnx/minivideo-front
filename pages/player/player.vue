<template>
  <view class="player-container">
    <!-- 视频轮播组件 - 实现上下滑动切换剧集（只渲染3个item） -->
    <swiper
        class="video-swiper"
        :vertical="true"
        :current="currentSwiperIndex"
        @change="onSwiperChange"
        @transition="onSwiperTransition"
        :duration="300"
        :circular="circular"
        :indicator-dots="false"
    >
    <!-- 只渲染3个swiper-item（当前/上一/下一） -->
      <swiper-item v-for="(episode, index) in videoData" :key="episode && episode.id ? episode.id : index">
        <view class="video-player" @click="onVideoClick">
        <!-- 视频组件 - 核心播放控件 -->
        <video
          :id="'videoPlayer-' + (episode && episode.id ? episode.id : index)"
          :src="index === videoIndex ? (episode && episode.videoUrl ? episode.videoUrl : '') : ''"
          class="video"
          @error="onVideoError"
          @loadedmetadata="onVideoLoaded"
          @play="onVideoPlay"
          @pause="onVideoPause"
          @ended="onVideoEnded"
          @timeupdate="onVideoTimeUpdate"
          object-fit="cover"
          controls="false"
          preload="metadata"
          show-progress="false"
          hide-progress="true"
          show-center-play-btn="false"
          show-play-btn="false"
          show-fullscreen-btn="false"
          show-volume-btn="false"
          autoplay="false"
          hide-fullscreen-btn="true"
          hide-play-btn="true"
          hide-volume-btn="true"
        ></video>

        <!-- 视频覆盖层 - 包含所有控制按钮和信息展示 -->
<!--        <view class="video-overlay" :class="{ 'controls-hidden': !showControls }">-->
<!--          &lt;!&ndash; 顶部导航栏 - 返回首页 + 剧集标题 &ndash;&gt;-->
<!--          <view class="top-bar" v-if="showControls">-->
<!--            <view class="back-home-button" @click="goBackHome">-->
<!--              <text class="back-icon">←</text>-->
<!--              <text class="back-text">首页</text>-->
<!--            </view>-->
<!--            <view class="episode-title">-->
<!--              <text>第{{ currentEpisode.episodeNumber }}集</text>-->
<!--            </view>-->
<!--            <view class="placeholder"></view>-->
<!--          </view>-->

<!--          &lt;!&ndash; 中央播放/暂停按钮 - 点击控制播放状态 &ndash;&gt;-->
<!--          <view class="play-pause-center" :class="{ 'show': showPlayButton }" @click.stop="togglePlayPause" v-if="showControls">-->
<!--            <text class="play-icon">{{ isPlaying ? '❚❚' : '▶' }}</text>-->
<!--          </view>-->

<!--          &lt;!&ndash; 右侧功能按钮栏 - 点赞、评论、分享、选集 &ndash;&gt;-->
<!--          <view class="right-controls" v-if="showControls">-->
<!--            <view class="control-item" @click.stop="toggleLike">-->
<!--              <text class="control-icon">{{ isLiked ? '❤️' : '🤍' }}</text>-->
<!--              <text class="control-text">{{ likeCount }}</text>-->
<!--            </view>-->
<!--            <view class="control-item" @click.stop="showComments">-->
<!--              <text class="control-icon">💬</text>-->
<!--              <text class="control-text">{{ commentCount }}</text>-->
<!--            </view>-->
<!--            <view class="control-item" @click.stop="onShare">-->
<!--              <text class="control-icon">🔄</text>-->
<!--              <text class="control-text">分享</text>-->
<!--            </view>-->
<!--            <view class="control-item" @click.stop="toggleEpisodeList">-->
<!--              <text class="control-icon">📺</text>-->
<!--              <text class="control-text">选集</text>-->
<!--            </view>-->
<!--          </view>-->

<!--          &lt;!&ndash; 底部控制栏 - 剧集信息、进度条、倍速控制 &ndash;&gt;-->
<!--          <view class="bottom-bar" v-if="showControls">-->
<!--            <view class="episode-info">-->
<!--              <text class="episode-name">{{ currentEpisode.title }}</text>-->
<!--              <text class="episode-desc">精彩内容，不容错过</text>-->
<!--            </view>-->

<!--            &lt;!&ndash; 进度条容器 &ndash;&gt;-->
<!--            <view class="progress-container" @click.stop>-->
<!--              <text class="time-text">{{ currentTimeFormatted }}</text>-->
<!--              <view class="progress-bar">-->
<!--                &lt;!&ndash; 进度条轨道 - 包含缓存进度、播放进度、滑块 &ndash;&gt;-->
<!--                <view class="progress-track" @click.stop="onProgressBarClick">-->
<!--                  <view class="progress-buffered" :style="{ width: bufferedProgress + '%' }"></view>-->
<!--                  <view class="progress-played" :style="{ width: progress + '%' }"></view>-->
<!--                  <view class="progress-handle" :style="{ left: progress + '%' }"-->
<!--                        @touchstart.stop="onHandleTouchStart"-->
<!--                        @touchmove.stop="onHandleTouchMove"-->
<!--                        @touchend.stop="onHandleTouchEnd">-->
<!--                  </view>-->
<!--                </view>-->
<!--              </view>-->
<!--              <text class="time-text">{{ durationFormatted }}</text>-->
<!--            </view>-->

<!--            &lt;!&ndash; 倍速控制按钮 &ndash;&gt;-->
<!--            <view class="speed-control" @click.stop="toggleSpeedMenu">-->
<!--              <text class="speed-text">{{ playbackRate }}x</text>-->
<!--              &lt;!&ndash; 倍速选择菜单 &ndash;&gt;-->
<!--              <view class="speed-menu" v-if="showSpeedMenu">-->
<!--                <view-->
<!--                    v-for="rate in playbackRates"-->
<!--                    :key="rate"-->
<!--                    class="speed-item"-->
<!--                    :class="{ 'active': playbackRate === rate }"-->
<!--                    @click.stop="setPlaybackRate(rate)"-->
<!--                >-->
<!--                  <text>{{ rate }}x</text>-->
<!--                </view>-->
<!--              </view>-->
<!--            </view>-->
<!--          </view>-->
<!--        </view>-->
<!--        -->

      </view>
    </swiper-item>
    </swiper>

<!--    &lt;!&ndash; 剧集选择列表弹窗 &ndash;&gt;-->
<!--    <view class="episode-list-container" :class="{ 'show': showEpisodeList }">-->
<!--      <view class="episode-list-header">-->
<!--        <text class="list-title">选集</text>-->
<!--        <text class="close-btn" @click.stop="toggleEpisodeList">✕</text>-->
<!--      </view>-->
<!--      <view class="episode-scroll">-->
<!--        <view class="episode-grid">-->
<!--          <view-->
<!--              v-for="episode in originData"-->
<!--              :key="episode.id"-->
<!--              class="episode-item"-->
<!--              :class="{-->
<!--              'current': Number(episode.episodeNumber) === Number(currentEpisode.episodeNumber),-->
<!--              'watched': episode.watched-->
<!--              }"-->
<!--              @click="playSpecificEpisode(episode.episodeNumber)"-->
<!--              >-->
<!--          <text class="episode-number">{{ episode.episodeNumber }}</text>-->
<!--        </view>-->
<!--      </view>-->
<!--    </view>-->
<!--  </view>-->

<!--    &lt;!&ndash; 评论弹窗 &ndash;&gt;-->
<!--    <view class="comments-container" :class="{ 'show': showCommentsPanel }">-->
<!--      <view class="comments-header">-->
<!--        <text class="comments-title">评论 ({{ commentCount }})</text>-->
<!--        <text class="close-btn" @click="hideComments">✕</text>-->
<!--      </view>-->
<!--      <view class="comments-list">-->
<!--        <view v-if="comments.length === 0" class="no-comments">-->
<!--          <text>暂无评论，快来抢沙发吧！</text>-->
<!--        </view>-->
<!--        <view v-for="comment in comments" :key="comment.id" class="comment-item">-->
<!--          <view class="comment-avatar">-->
<!--            <text class="avatar-text">{{ comment.userName.charAt(0) }}</text>-->
<!--          </view>-->
<!--          <view class="comment-content">-->
<!--            <view class="comment-header">-->
<!--              <text class="comment-username">{{ comment.userName }}</text>-->
<!--              <text class="comment-time">{{ comment.time }}</text>-->
<!--            </view>-->
<!--            <text class="comment-text">{{ comment.content }}</text>-->
<!--            <view class="comment-actions">-->
<!--              <text class="like-btn" @click="likeComment(comment.id)">-->
<!--                {{ comment.isLiked ? '❤️' : '🤍' }} {{ comment.likeCount }}-->
<!--              </text>-->
<!--            </view>-->
<!--          </view>-->
<!--        </view>-->
<!--      </view>-->
<!--      <view class="comment-input-area">-->
<!--        <input-->
<!--            type="text"-->
<!--            placeholder="写下你的评论..."-->
<!--            class="comment-input"-->
<!--            v-model="newComment"-->
<!--            @confirm="sendComment"-->
<!--            :style="{ zIndex: 9999 }"-->
<!--            autocomplete="off"-->
<!--            spellcheck="false"-->
<!--        />-->
<!--        <button class="send-btn" @click="sendComment" :disabled="!newComment.trim()" :style="{ zIndex: 9999 }">发送</button>-->
<!--      </view>-->
<!--    </view>-->
  </view>
</template>

<script>
import { API_BASE_URL } from '../../api/index.js';
export default {
  data() {
    return {
      // ========== 基础数据 ==========
      dramaId: '',                  // 剧集ID
      currentEpisodeNumber: 1,      // 当前播放集数
      totalEpisodes: 0,             // 总集数
      currentEpisode: {             // 当前剧集详情
        id: "1",
        dramaId: "",
        episodeNumber: 1,
        title: "第一集：相遇",
        videoUrl: "/static/mp4/1.mp4",
        duration: 600
      },
      originData: [],               // 所有剧集列表（总数据）
      videoData: [],                // 渲染用的3个剧集（当前/上一/下一）
      originIndex: 0,               // 当前集在originData的索引
      videoIndex: 0,                // 当前集在videoData的索引（0/1/2）
      playStatus: '初始化中',       // 播放状态文本
      showPlayButton: false,        // 是否显示中央播放按钮
      videoContext: null,           // 当前视频上下文
      videoContexts: {},            // 存储所有视频的上下文
      touchStartY: 0,               // 触摸起始Y坐标
      touchEndY: 0,                 // 触摸结束Y坐标
      touchStartX: 0,               // 进度条触摸起始X坐标
      touchStartProgress: 0,        // 进度条触摸起始进度

      // ========== 轮播相关 ==========
      currentSwiperIndex: 0,        // 当前轮播索引
      circular: false,              // swiper是否循环（第一集关闭）

      // ========== 播放控制 ==========
      isPlaying: false,              // 是否正在播放
      isLiked: false,               // 是否点赞
      likeCount: 1234,              // 点赞数
      commentCount: 567,            // 评论数
      showEpisodeList: false,       // 是否显示选集列表
      showCommentsPanel: false,     // 是否显示评论面板
      showSpeedMenu: false,         // 是否显示倍速菜单
      playbackRate: 1.0,            // 当前播放倍速
      playbackRates: [0.5, 0.75, 1.0, 1.25, 1.5, 2.0], // 可选倍速
      // hidePlayButtonTimer: null,    // 隐藏播放按钮定时器
      // showControls: true,           // 是否显示控制栏
      // hideControlsTimer: null,      // 隐藏控制栏定时器

      // ========== 进度条相关 ==========
      currentTime: 0,               // 当前播放时间（秒）
      duration: 0,                  // 视频总时长（秒）
      progress: 0,                  // 播放进度百分比
      bufferedProgress: 0,          // 缓存进度百分比

      // ========== 评论相关 ==========
      comments: [],                 // 评论列表
      newComment: ""                // 新评论内容
    }
  },

  /**
   * 页面生命周期
   */
  onLoad(options) {
    // 初始化剧集ID和播放集数
    this.dramaId = options.id || options.dramaId;
    this.currentEpisodeNumber = parseInt(options.episodeNumber) || 1;
    console.log('onLoad - Current episode number:', this.currentEpisodeNumber);
    console.log('onLoad - Current video URL:', this.currentEpisode.videoUrl);

    // 加载剧集数据和评论数据
    this.loadEpisodes();
    //this.loadComments();
  },

  onReady() {
    // 初始化3个视频上下文（videoData）
    this.initVideoContexts();

    // 获取当前视频上下文
    if (this.currentEpisode) {
      const videoId = 'videoPlayer-' + this.currentEpisode.id;
      this.videoContext = this.videoContexts[videoId];
    }

    // // 启动自动隐藏定时器
    // this.resetHideControlsTimer();
  },

  // onUnload() {
  //   // 清除所有定时器，防止内存泄漏
  //   if (this.hideControlsTimer) clearTimeout(this.hideControlsTimer);
  //   if (this.hidePlayButtonTimer) clearTimeout(this.hidePlayButtonTimer);
  // },

  /**
   * 计算属性
   */
  // computed: {
  //   // 格式化当前时间为 MM:SS 格式
  //   currentTimeFormatted() {
  //     return this.formatTime(this.currentTime);
  //   },
  //
  //   // 格式化总时长为 MM:SS 格式
  //   durationFormatted() {
  //     return this.formatTime(this.duration);
  //   }
  // },

  methods: {


    // ======================================
    // ========== 数据加载相关方法（适配新数据结构） ==========
    // ======================================

    /**
     * 加载剧集数据
     * 先获取短剧详情获取总集数，再获取剧集列表
     * 后端数据获取失败时使用本地模拟数据
     */
    loadEpisodes() {
      // 获取短剧详情（总集数）
      uni.request({
        url: `${API_BASE_URL}/drama/detail/${this.dramaId}`,
        method: 'GET',
        success: (detailRes) => {
          console.log('短剧详情请求成功:', detailRes);
          if (detailRes.data && detailRes.data.data) {
            this.totalEpisodes = detailRes.data.data.totalEpisodes || 20;
          }
          this.loadEpisodeList(); // 获取剧集列表
        },
        fail: (err) => {
          console.log('短剧详情请求失败:', err);
          this.totalEpisodes = 20; // 使用默认值
          this.loadEpisodeList(); // 获取剧集列表
        }
      });
    },

    /**
     * 加载剧集列表（内部方法）
     */
    loadEpisodeList() {
      uni.request({
        url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
        method: 'GET',
        success: (res) => {
          console.log('剧集列表请求成功:', res);
          if (res.data && res.data.data && res.data.data.length > 0) {
            this.originData = res.data.data; // 总数据存入originData
          } else {
            this.originData = this.getMockEpisodes(); // 使用模拟数据
          }
          // 找到当前集在总列表的索引
          this.originIndex = this.originData.findIndex(e => e.episodeNumber === this.currentEpisodeNumber);
          this.originIndex = this.originIndex === -1 ? 0 : this.originIndex;
          // 初始化3个渲染用的剧集
          this.initSwiperData(this.originIndex);
          // 更新当前剧集
          this.updateCurrentEpisode();
          console.log('originData:', this.originData);
          console.log('videoData:', this.videoData);
        },
        fail: (err) => {
          console.log('剧集列表请求失败:', err);
          this.originData = this.getMockEpisodes(); // 使用模拟数据
          // 找到当前集在总列表的索引
          this.originIndex = this.originData.findIndex(e => e.episodeNumber === this.currentEpisodeNumber);
          this.originIndex = this.originIndex === -1 ? 0 : this.originIndex;
          // 初始化3个渲染用的剧集
          this.initSwiperData(this.originIndex);
          // 更新当前剧集
          this.updateCurrentEpisode();
          console.log('originData:', this.originData);
          console.log('videoData:', this.videoData);
        }
      });
    },

    /**
     * 初始化所有视频上下文（适配videoData）
     */
    initVideoContexts() {
      this.videoData.forEach((episode, index) => {
        if (episode && episode.id) {
          const videoId = 'videoPlayer-' + episode.id;
          this.videoContexts[videoId] = uni.createVideoContext(videoId);
          // 非当前集的视频直接暂停并清空进度
          if (index !== this.videoIndex) {
            try {
              this.videoContexts[videoId].pause();
              this.videoContexts[videoId].seek(0);
            } catch (e) {}
          } else {
            // 当前集的视频设置正确的播放状态
            try {
              // 确保当前视频上下文正确
              this.videoContext = this.videoContexts[videoId];
            } catch (e) {}
          }
        }
      });
    },

    // ======================================
    // ========== 新增核心方法：初始化3个swiper-item数据 ==========
    // ======================================
    initSwiperData(originIndex = this.originIndex) {
      const originDataLength = this.originData.length;
      if (originDataLength === 0) return;

      const videoList = [];
      videoList[this.videoIndex] = this.originData[originIndex];
      const prevOriginIndex = originIndex - 1 === -1 ? originDataLength - 1 : originIndex - 1;
      const prevVideoIndex = this.videoIndex - 1 === -1 ? 2 : this.videoIndex - 1;

      videoList[prevVideoIndex] = this.originData[prevOriginIndex];
      const nextOriginIndex = originIndex + 1 === originDataLength ? 0 : originIndex + 1;
      const nextVideoIndex = this.videoIndex + 1 === 3 ? 0 : this.videoIndex + 1;

      videoList[nextVideoIndex] = this.originData[nextVideoIndex];

      this.videoData = videoList;
      this.circular = originIndex === 0 ? false : true;

      // 强制更新视图，确保 src 条件判断生效
      this.$nextTick(() => {
        this.initVideoContexts();
        // 确保当前视频上下文正确
        const currentEpisode = this.originData[originIndex];
        if (currentEpisode && currentEpisode.id) {
          const videoId = 'videoPlayer-' + currentEpisode.id;
          this.videoContext = this.videoContexts[videoId];
        }
      });
    },

    /**
     * 轮播图切换事件处理（核心：判断滑动方向，更新索引）
     * @param {Object} e - 事件对象
     */
    onSwiperChange(e) {
      const newIndex = e.detail.current;
      const originDataLength = this.originData.length;
      if (originDataLength === 0) return;

      // 判断滑动方向：向下滑（下一集）
      if (this.videoIndex - newIndex === 2 || this.videoIndex - newIndex === -1) {
        this.originIndex = this.originIndex + 1 === originDataLength ? 0 : this.originIndex + 1;
        this.videoIndex = this.videoIndex + 1 === 3 ? 0 : this.videoIndex + 1;
      }
      // 向上滑（上一集）
      else if (this.videoIndex - newIndex === -2 || this.videoIndex - newIndex === 1) {
        this.originIndex = this.originIndex - 1 === -1 ? originDataLength - 1 : this.originIndex - 1;
        this.videoIndex = this.videoIndex - 1 === -1 ? 2 : this.videoIndex - 1;
      }

      // 更新轮播索引
      this.currentSwiperIndex = newIndex;
      // 重新初始化3个渲染用剧集
      this.initSwiperData(this.originIndex);
      // 提示切换结果
      uni.showToast({
        title: `第${this.currentEpisodeNumber}集`,
        icon: 'none'
      });
    },

    // ======================================
    // ========== 剧集切换相关方法（重写核心逻辑） ==========
    // ======================================

    /**
     * 更新当前剧集信息
     * 重置播放状态、进度条、重新加载评论和视频
     */
    updateCurrentEpisode() {
      const episode = this.originData[this.originIndex];
      if (episode) {
        this.currentEpisode = episode;
        this.currentEpisodeNumber = episode.episodeNumber;

        // 重置状态
        this.showControls = true;
        this.resetHideControlsTimer();
        this.isPlaying = false;
        this.playbackRate = 1.0;
        this.showSpeedMenu = false;
        this.showEpisodeList = false;
        this.showCommentsPanel = false;
        this.progress = 0;
        this.bufferedProgress = 0;
        this.currentTime = 0;
        this.duration = 0;
        // this.loadComments();

        // 暂停所有视频
        Object.values(this.videoContexts).forEach(context => {
          try { context.pause(); } catch (e) {}
        });

        // 确保 DOM 更新后再获取视频上下文并加载
        this.$nextTick(() => {
          setTimeout(() => {
            try {
              const videoId = 'videoPlayer-' + episode.id;
              if (!this.videoContexts[videoId]) {
                this.videoContexts[videoId] = uni.createVideoContext(videoId);
              }
              this.videoContext = this.videoContexts[videoId];
              if (this.videoContext) {
                console.log('懒加载：开始加载当前视频:', videoId);
                this.videoContext.seek(0);
                this.videoContext.playbackRate(this.playbackRate);
                this.videoContext.play();
                this.isPlaying = true;
              }
            } catch (e) {
              console.log('视频播放控制错误:', e);
            }
          }, 300); // 延迟 300ms 确保 src 已赋值
        });
      }
    },


    /**
     * 获取模拟剧集数据
     * 后端数据获取失败时的备用方案
     * @returns {Array} 模拟的剧集数据数组
     */
    // getMockEpisodes() {
    //   const episodes = [];
    //   for (let i = 1; i <= this.totalEpisodes; i++) {
    //     episodes.push({
    //       id: i.toString(),
    //       dramaId: this.dramaId,
    //       episodeNumber: i,
    //       title: `第${i}集`,
    //       videoUrl: `/static/mp4/${i}.mp4`,
    //       duration: 600,
    //       watched: i <= this.currentEpisodeNumber
    //     });
    //   }
    //   return episodes;
    // },


    /**
     * 播放上一集
     */
    playPreviousEpisode() {
      // 更新总列表索引（边界处理）
      this.originIndex = this.originIndex - 1 === -1 ? this.originData.length - 1 : this.originIndex - 1;
      // 更新videoIndex（0/1/2循环）
      this.videoIndex = this.videoIndex - 1 === -1 ? 2 : this.videoIndex - 1;
      // 重新初始化3个渲染用剧集
      this.initSwiperData(this.originIndex);
      // 更新轮播索引
      this.currentSwiperIndex = this.videoIndex;
      // 更新当前剧集
      this.updateCurrentEpisode();
    },

    /**
     * 播放下一集
     */
    playNextEpisode() {
      // 更新总列表索引（边界处理）
      this.originIndex = this.originIndex + 1 === this.originData.length ? 0 : this.originIndex + 1;
      // 更新videoIndex（0/1/2循环）
      this.videoIndex = this.videoIndex + 1 === 3 ? 0 : this.videoIndex + 1;
      // 重新初始化3个渲染用剧集
      this.initSwiperData(this.originIndex);
      // 更新轮播索引
      this.currentSwiperIndex = this.videoIndex;
      // 更新当前剧集
      this.updateCurrentEpisode();
    },

    /**
     * 播放指定集数
     * @param {number} episodeNumber - 要播放的集数
     */
    playSpecificEpisode(episodeNumber) {
      // 找到指定集在总列表的索引
      const targetIndex = this.originData.findIndex(e => e.episodeNumber === episodeNumber);
      if (targetIndex !== -1) {
        this.originIndex = targetIndex;
        // 重置videoIndex为0（默认当前集在0号位）
        this.videoIndex = 0;
        // 重新初始化3个渲染用剧集
        this.initSwiperData(this.originIndex);
        // 更新轮播索引
        this.currentSwiperIndex = 0;
        // 更新当前剧集
        this.updateCurrentEpisode();
      }
      this.showEpisodeList = false;
    },

    // ======================================
    // ========== 轮播相关方法（重写核心逻辑） ==========
    // ======================================



    /**
     * 轮播图过渡事件 - 滑动过程中暂停播放
     * @param {Object} e - 事件对象
     */
    onSwiperTransition(e) {
      try {
        // 暂停所有视频，避免在滑动过程中多个视频同时播放
        Object.values(this.videoContexts).forEach(context => {
          try { context.pause(); } catch (e) {}
        });
      } catch (e) {}
    },

    // ======================================
    // ========== 原有方法（无修改，保留） ==========
    // ======================================

    /**
     * 切换播放/暂停状态
     */
    togglePlayPause() {
      // 关闭弹窗
      if (this.showCommentsPanel || this.showEpisodeList) {
        this.showCommentsPanel = false;
        this.showEpisodeList = false;
        this.showSpeedMenu = false;
        return;
      }

      // 确保视频上下文正确
      if (!this.videoContext) {
        const videoId = 'videoPlayer-' + this.currentEpisode.id;
        this.videoContext = this.videoContexts[videoId] || uni.createVideoContext(videoId);
        if (!this.videoContext) {
          console.log('无法获取视频上下文');
          return;
        }
      }

      // 切换播放状态
      if (this.isPlaying) {
        try {
          this.videoContext.pause();
        } catch (e) {
          console.log('暂停视频失败:', e);
        }
      } else {
        try {
          this.videoContext.play();
        } catch (e) {
          console.log('播放视频失败:', e);
        }
      }
      this.showPlayButton = true;

      // // 自动隐藏播放按钮
      // clearTimeout(this.hidePlayButtonTimer);
      // this.hidePlayButtonTimer = setTimeout(() => {
      //   this.showPlayButton = false;
      // }, 1500);
      //
      // // 重置控制栏隐藏定时器
      // this.resetHideControlsTimer();
    },

    /**
     * 点击视频区域事件
     * @param {Object} e - 事件对象
     */
    onVideoClick(e) {
      // 确保视频上下文正确
      if (!this.videoContext) {
        const videoId = 'videoPlayer-' + this.currentEpisode.id;
        this.videoContext = this.videoContexts[videoId] || uni.createVideoContext(videoId);
      }

      // if (!this.showControls) {
      //   // 显示控制栏
      //   this.showControls = true;
      //   this.resetHideControlsTimer();
      // } else {
        // 切换播放/暂停
        this.togglePlayPause();
      // }
    },

    // /**
    //  * 重置控制栏自动隐藏定时器
    //  */
    // resetHideControlsTimer() {
    //   clearTimeout(this.hideControlsTimer);
    //   this.hideControlsTimer = setTimeout(() => {
    //     this.showControls = false;
    //   }, 2000);
    // },

    /**
     * 切换点赞状态
     */
    toggleLike() {
      this.resetHideControlsTimer();
      this.isLiked = !this.isLiked;
      this.likeCount += this.isLiked ? 1 : -1;
      uni.showToast({
        title: this.isLiked ? '已点赞' : '取消点赞',
        icon: 'success'
      });
    },

    /**
     * 分享功能
     */
    onShare() {
      this.resetHideControlsTimer();
      uni.share({
        provider: 'weixin',
        scene: 'WXSceneSession',
        type: 0,
        title: `我正在看第${this.currentEpisode.episodeNumber}集：${this.currentEpisode.title}`,
        desc: '精彩短剧，快来一起看！',
        path: `/pages/player/player?id=${this.dramaId}&episodeNumber=${this.currentEpisode.episodeNumber}`,
        imageUrl: '',
        success: () => {
          uni.showToast({ title: '分享成功', icon: 'success' });
        },
        fail: () => {
          uni.showToast({ title: '分享失败', icon: 'none' });
        }
      });
    },

    /**
     * 切换倍速菜单显示状态
     */
    toggleSpeedMenu() {
      this.resetHideControlsTimer();
      this.showSpeedMenu = !this.showSpeedMenu;
      this.showEpisodeList = false;
      this.showCommentsPanel = false;
    },

    /**
     * 设置播放速度
     * @param {number} rate - 播放倍速
     */
    setPlaybackRate(rate) {
      this.resetHideControlsTimer();
      this.playbackRate = rate;
      this.videoContext.playbackRate(rate);
      this.showSpeedMenu = false;
      uni.showToast({ title: `${rate}x`, icon: 'none' });
    },

    /**
     * 返回首页
     */
    goBackHome() {
      this.resetHideControlsTimer();
      uni.redirectTo({
        url: '/pages/index/index'
      });
    },

    // ======================================
    // ========== 进度条相关方法 ==========
    // ======================================

    /**
     * 格式化时间为 MM:SS 格式
     * @param {number} seconds - 秒数
     * @returns {string} 格式化后的时间字符串
     */
    formatTime(seconds) {
      if (!seconds || isNaN(seconds)) {
        return '00:00';
      }
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = Math.floor(seconds % 60);
      return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    },

    /**
     * 点击进度条跳转播放位置
     * @param {Object} e - 点击事件对象
     */
    onProgressBarClick(e) {
      this.resetHideControlsTimer();
      e.stopPropagation();
      e.preventDefault();

      // 计算点击位置百分比
      const track = e.currentTarget;
      const rect = track.getBoundingClientRect();
      const clickX = e.clientX || e.touches[0].clientX;
      const relativeX = Math.max(0, Math.min(clickX - rect.left, rect.width));
      const percent = (relativeX / rect.width) * 100;
      const value = Math.max(0, Math.min(100, percent));

      // 更新进度
      this.progress = value;
      this.bufferedProgress = Math.min(value + 10, 100);

      if (this.duration > 0) {
        const seekTime = (value * this.duration) / 100;
        this.currentTime = seekTime;
        this.videoContext.seek(seekTime);
        this.videoContext.play();
        this.isPlaying = true;
      }
    },

    /**
     * 进度条滑块触摸开始
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
      this.touchStartProgress = this.progress;
    },

    /**
     * 进度条滑块触摸移动
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchMove(e) {
      const touchX = e.touches[0].clientX;
      const deltaX = touchX - this.touchStartX;

      // 计算新进度
      const progressBar = uni.createSelectorQuery().in(this).select('.progress-track');
      progressBar.boundingClientRect((rect) => {
        if (rect) {
          const percentChange = (deltaX / rect.width) * 100;
          let newValue = this.touchStartProgress + percentChange;
          newValue = Math.max(0, Math.min(100, newValue));

          this.progress = newValue;
          if (this.duration > 0) {
            this.currentTime = (newValue * this.duration) / 100;
          }
        }
      }).exec();
    },

    /**
     * 进度条滑块触摸结束
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchEnd(e) {
      if (this.duration > 0) {
        const seekTime = (this.progress * this.duration) / 100;
        this.videoContext.seek(seekTime);
        this.currentTime = seekTime;

        this.bufferedProgress = Math.min(this.progress + 10, 100);
        this.videoContext.play();
        this.isPlaying = true;
      }
    },

    // ======================================
    // ========== 视频事件回调 ==========
    // ======================================

    /**
     * 视频播放错误处理
     * @param {Object} e - 错误事件对象
     */
    onVideoError(e) {
      console.log('视频播放错误 - 错误对象:', e);
      console.log('视频播放错误 - 错误类型:', e.detail ? e.detail.errMsg : '未知错误');
      console.log('当前视频URL:', this.currentEpisode.videoUrl);

      // 使用备用视频地址
      if (this.currentEpisode.videoUrl.startsWith('/static/mp4/')) {
        console.log('尝试使用回退视频URL...');
        this.currentEpisode.videoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
        uni.showToast({
          title: '本地视频加载失败，使用回退视频',
          icon: 'none'
        });

        // 重新初始化视频上下文
        setTimeout(() => {
          const videoId = 'videoPlayer-' + this.currentEpisode.id;
          this.videoContext = this.videoContexts[videoId] || uni.createVideoContext(videoId);
        }, 100);
      } else {
        this.playStatus = '播放错误';
        this.isPlaying = false;
        uni.showToast({ title: '视频加载失败', icon: 'none' });
      }
    },

    /**
     * 视频加载成功处理
     * @param {Object} e - 加载事件对象
     */
    onVideoLoaded(e) {
      console.log('视频加载成功:', e);
      this.playStatus = '加载成功';
      this.duration = e.detail.duration; // 获取总时长
      // 移除自动设置isPlaying为true的逻辑，由播放控制逻辑管理
    },

    /**
     * 视频播放时间更新
     * @param {Object} e - 时间更新事件对象
     */
    onVideoTimeUpdate(e) {
      this.currentTime = e.detail.currentTime;
      // 更新进度百分比
      if (this.duration > 0) {
        this.progress = (this.currentTime / this.duration) * 100;
        // 模拟缓存进度
        const targetBufferedProgress = Math.min(this.progress + 20, 100);
        if (this.bufferedProgress < targetBufferedProgress) {
          this.bufferedProgress += 0.5;
          this.bufferedProgress = Math.min(this.bufferedProgress, targetBufferedProgress);
        }
      }
    },

    /**
     * 视频开始播放
     * @param {Object} e - 播放事件对象
     */
    onVideoPlay(e) {
      console.log('视频开始播放:', e);
      this.playStatus = '正在播放';
      this.isPlaying = true;
    },

    /**
     * 视频暂停
     * @param {Object} e - 暂停事件对象
     */
    onVideoPause(e) {
      console.log('视频暂停:', e);
      this.playStatus = '已暂停';
      this.isPlaying = false;
    },

    /**
     * 视频播放结束
     */
    onVideoEnded() {
      console.log('视频播放结束');
      this.isPlaying = false;
      uni.showToast({ title: '当前集播放完毕', icon: 'none', duration: 500 });

      // 自动播放下一集
      if (this.currentEpisodeNumber < this.totalEpisodes) {
        setTimeout(() => {
          this.playNextEpisode();
        }, 500); // 延迟500ms切换，让用户看到播放完毕的提示
      }
    },

    // ======================================
    // ========== 选集列表相关方法 ==========
    // ======================================

    /**
     * 切换选集列表显示状态
     */
    toggleEpisodeList() {
      this.resetHideControlsTimer();
      this.$set(this, 'showEpisodeList', !this.showEpisodeList);
      this.$set(this, 'showCommentsPanel', false);
      this.$set(this, 'showSpeedMenu', false);

      clearTimeout(this.hidePlayButtonTimer);
      this.showPlayButton = false;
    },

    // ======================================
    // ========== 评论相关方法 ==========
    // ======================================

    /**
     * 显示评论面板
     */
    showComments() {
      this.resetHideControlsTimer();
      this.showCommentsPanel = true;
      this.showEpisodeList = false;
      this.showSpeedMenu = false;

      clearTimeout(this.hidePlayButtonTimer);
      this.showPlayButton = false;
    },

    /**
     * 隐藏评论面板
     */
    hideComments() {
      this.resetHideControlsTimer();
      this.showCommentsPanel = false;
      this.showSpeedMenu = false;
    },

    /**
     * 加载评论数据
     */
    loadComments() {
      console.log('加载评论数据，dramaId:', this.dramaId, 'episodeId:', this.currentEpisode.id);
      uni.request({
        url: `${API_BASE_URL}/comment/drama/${this.dramaId}/episode/${this.currentEpisode.id}`,
        method: 'GET',
        success: (res) => {
          console.log('评论数据加载成功:', res);
          if (res.data && res.data.success && res.data.data) {
            this.comments = res.data.data.map(comment => ({
              id: comment.id,
              userName: comment.userName,
              content: comment.content,
              time: comment.timeString,
              likeCount: comment.likeCount,
              isLiked: comment.isLiked
            }));
            this.commentCount = res.data.count || this.comments.length;
          }
        },
        fail: (err) => {
          console.log('评论数据加载失败:', err);
        }
      });
    },

    /**
     * 点赞评论
     * @param {string} commentId - 评论ID
     */
    likeComment(commentId) {
      this.resetHideControlsTimer();
      const comment = this.comments.find(c => c.id === commentId);
      if (comment) {
        // 本地更新
        const newLikeCount = comment.isLiked ? comment.likeCount - 1 : comment.likeCount + 1;
        comment.isLiked = !comment.isLiked;
        comment.likeCount = newLikeCount;

        // 后端同步
        uni.request({
          url: `${API_BASE_URL}/comment/like/${commentId}`,
          method: 'POST',
          data: { likeCount: newLikeCount },
          success: (res) => {
            console.log('点赞状态更新成功:', res);
            if (!res.data || !res.data.success) {
              // 回滚状态
              comment.isLiked = !comment.isLiked;
              comment.likeCount = comment.isLiked ? newLikeCount + 1 : newLikeCount - 1;
              uni.showToast({ title: '点赞失败', icon: 'none' });
            }
          },
          fail: (err) => {
            console.log('点赞状态更新失败:', err);
            // 回滚状态
            comment.isLiked = !comment.isLiked;
            comment.likeCount = comment.isLiked ? newLikeCount + 1 : newLikeCount - 1;
            uni.showToast({ title: '网络错误，点赞失败', icon: 'none' });
          }
        });
      }
    },

    /**
     * 发送评论
     */
    sendComment() {
      this.resetHideControlsTimer();
      const commentContent = this.newComment.trim();

      // 验证
      if (!commentContent) {
        uni.showToast({ title: '评论内容不能为空', icon: 'none' });
        return;
      }
      if (commentContent.length > 200) {
        uni.showToast({ title: '评论内容不能超过200字', icon: 'none' });
        return;
      }

      // 发送评论
      uni.request({
        url: `${API_BASE_URL}/comment/add`,
        method: 'POST',
        data: {
          dramaId: this.dramaId,
          episodeId: this.currentEpisode.id,
          userName: "当前用户",
          content: commentContent
        },
        success: (res) => {
          console.log('评论发送成功:', res);
          if (res.data && res.data.success) {
            this.newComment = ""; // 清空输入
            // this.loadComments(); // 重新加载评论
            uni.showToast({ title: '评论成功', icon: 'success', duration: 1500 });

            // 滚动到顶部
            setTimeout(() => {
              uni.pageScrollTo({ scrollTop: 0, duration: 300 });
            }, 100);
          } else {
            uni.showToast({ title: res.data.message || '评论失败', icon: 'none' });
          }
        },
        fail: (err) => {
          console.log('评论发送失败:', err);
          uni.showToast({ title: '网络错误，评论失败', icon: 'none' });
        }
      });
    }
  }
}
</script>
<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 主容器 - 全屏黑色背景 */
.player-container {
  width: 100vw;
  height: 100vh;
  background-color: #000;
  color: white;
  overflow: hidden;
  position: relative;
}

/* 视频轮播容器 - 全屏垂直轮播 */
.video-swiper {
  width: 100%;
  height: 100vh;
  touch-action: pan-y;
}

/* 视频播放器容器 - 全屏 */
.video-player {
  width: 100%;
  height: 100vh;
  position: relative;
  background-color: #000;
  touch-action: pan-y;
}

/* 页面根元素样式 */
page {
  background-color: #000;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  background-color: #000;
}
::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 10rpx;
}
::-webkit-scrollbar-track {
  background-color: #000;
}

/* 视频组件 - 全屏覆盖 */
.video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 视频占位符 - 保持与视频相同的尺寸和样式 */
.video-placeholder {
  width: 100%;
  height: 100%;
  background-color: #000;
  position: absolute;
  top: 0;
  left: 0;
}

/* ========== 视频覆盖层样式 ========== */
.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
  transition: all 0.3s ease;
}
/* 控制按钮隐藏状态 */
.video-overlay.controls-hidden {
  opacity: 0;
}
/* 各控制区域过渡效果 */
.top-bar, .right-controls, .bottom-bar, .play-pause-center {
  transition: all 0.3s ease;
}

/* ========== 顶部导航栏 ========== */
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40rpx 30rpx 20rpx;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent);
  z-index: 10;
}
/* 返回首页按钮 */
.back-home-button {
  display: flex;
  align-items: center;
  padding: 10rpx 20rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 40rpx;
  pointer-events: auto;
  transition: all 0.3s ease;
  backdrop-filter: blur(10rpx);
}
.back-home-button:hover {
  background-color: rgba(0, 0, 0, 0.5);
  transform: scale(1.05);
}
.back-icon {
  color: #fff;
  font-size: 40rpx;
  font-weight: bold;
  margin-right: 5rpx;
}
.back-text {
  color: #fff;
  font-size: 28rpx;
  font-weight: 500;
}
/* 剧集标题 */
.episode-title {
  color: #fff;
  font-size: 32rpx;
  font-weight: bold;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
}
.placeholder {
  width: 120rpx;
}

/* ========== 中央播放/暂停按钮 ========== */
.play-pause-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 150rpx;
  height: 150rpx;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: auto;
  opacity: 0;
  z-index: 5;
  backdrop-filter: blur(10rpx);
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.3);
}
.play-pause-center.show {
  opacity: 1;
}
.play-pause-center:hover {
  transform: translate(-50%, -50%) scale(1.1);
}
.play-icon {
  color: #fff;
  font-size: 80rpx;
  font-weight: bold;
  margin-left: 10rpx;
}

/* ========== 右侧功能按钮栏 ========== */
.right-controls {
  position: absolute;
  right: 30rpx;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40rpx;
  pointer-events: auto;
  z-index: 10;
}
/* 功能按钮项 */
.control-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  cursor: pointer;
  transition: all 0.3s ease;
}
.control-item:hover {
  transform: scale(1.1);
}
.control-item:active {
  transform: scale(0.95);
}
.control-icon {
  font-size: 50rpx;
  color: #fff;
  filter: drop-shadow(0 2rpx 4rpx rgba(0, 0, 0, 0.5));
}
.control-text {
  font-size: 24rpx;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 5rpx 15rpx;
  border-radius: 20rpx;
  white-space: nowrap;
  backdrop-filter: blur(10rpx);
}

/* ========== 底部控制栏 ========== */
.bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  pointer-events: auto;
  z-index: 10;
}
/* 剧集信息 */
.episode-info {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}
.episode-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
}
.episode-desc {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* ========== 进度条样式 ========== */
.progress-container {
  position: absolute;
  bottom: 100rpx;
  left: 30rpx;
  right: 30rpx;
  display: flex;
  align-items: center;
  gap: 20rpx;
  pointer-events: auto;
  z-index: 11;
}
/* 时间文本 */
.time-text {
  font-size: 24rpx;
  color: #fff;
  min-width: 80rpx;
  text-align: center;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
}
/* 进度条容器 */
.progress-bar {
  flex: 1;
  height: 80rpx;
  display: flex;
  align-items: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
/* 进度条轨道 */
.progress-track {
  position: relative;
  width: 100%;
  height: 6rpx;
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 3rpx;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
/* 缓存进度 */
.progress-buffered {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 3rpx;
  transition: width 0.3s ease;
}
/* 播放进度 */
.progress-played {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: #ff4d4f;
  border-radius: 3rpx;
  transition: width 0.1s ease;
}
/* 进度滑块 */
.progress-handle {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 20rpx;
  height: 20rpx;
  background-color: #fff;
  border-radius: 50%;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 100;
}
.progress-handle:hover {
  transform: translate(-50%, -50%) scale(1.2);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.4);
}
/* 扩大点击区域 */
.progress-track::before {
  content: '';
  position: absolute;
  top: -20rpx;
  left: 0;
  width: 100%;
  height: 52rpx;
}

/* ========== 倍速控制样式 ========== */
.speed-control {
  position: relative;
  padding: 15rpx 25rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 30rpx;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10rpx);
}
.speed-control:hover {
  transform: scale(1.05);
}
.speed-text {
  font-size: 28rpx;
  font-weight: bold;
  color: #fff;
}
/* 倍速菜单 */
.speed-menu {
  position: absolute;
  bottom: 100%;
  right: 0;
  margin-bottom: 20rpx;
  background-color: rgba(0, 0, 0, 0.65);
  border-radius: 15rpx;
  padding: 10rpx;
  min-width: 120rpx;
  z-index: 20;
  backdrop-filter: blur(10rpx);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.3);
}
.speed-item {
  padding: 15rpx 25rpx;
  text-align: center;
  border-radius: 10rpx;
  cursor: pointer;
  transition: all 0.3s ease;
}
.speed-item:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}
.speed-item.active {
  background-color: rgba(255, 255, 255, 0.3);
  font-weight: bold;
}

/* ========== 剧集选择列表样式 ========== */
.episode-list-container {
  position: absolute;
  bottom: -100%;
  left: 0;
  width: 100%;
  height: 50%;
  background-color: rgba(0, 0, 0, 0.65);
  transition: bottom 0.3s ease;
  z-index: 30;
  backdrop-filter: blur(20rpx);
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.3);
}
.episode-list-container.show {
  bottom: 0;
}
.episode-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
}
.list-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
}
.close-btn {
  font-size: 40rpx;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
}
.close-btn:hover {
  transform: scale(1.2);
}
.episode-scroll {
  height: calc(100% - 100rpx);
  overflow-y: auto;
  padding: 20rpx;
}
/* 剧集网格 */
.episode-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20rpx;
}
.episode-item {
  padding: 25rpx 0;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 15rpx;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}
.episode-item:hover {
  background-color: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}
.episode-item:active {
  transform: scale(0.95);
}
.episode-item.current {
  background-color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 4rpx 12rpx rgba(255, 255, 255, 0.3);
}
.episode-item.watched {
  background-color: rgba(255, 255, 255, 0.1);
}
.episode-number {
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
}

/* ========== 评论面板样式 ========== */
.comments-container {
  position: absolute;
  bottom: -100%;
  left: 0;
  width: 100%;
  height: 50%;
  background-color: rgba(0, 0, 0, 0.65);
  transition: bottom 0.3s ease;
  z-index: 31; /* 比剧集列表高 */
  backdrop-filter: blur(20rpx);
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.comments-container.show {
  bottom: 0;
}
.comments-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
}
.comments-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
}
.comments-list {
  overflow-y: auto;
  padding: 20rpx;
  flex: 1;
  min-height: 0;
  pointer-events: auto;
}
.no-comments {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300rpx;
  color: rgba(255, 255, 255, 0.6);
  font-size: 28rpx;
}
/* 评论项 */
.comment-item {
  display: flex;
  gap: 20rpx;
  padding: 20rpx 0;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}
.comment-item:hover {
  background-color: rgba(255, 255, 255, 0.15);
  padding-left: 10rpx;
  padding-right: 10rpx;
  border-radius: 15rpx;
}
.comment-avatar {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
.avatar-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
}
.comment-content {
  flex: 1;
  min-width: 0;
}
.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}
.comment-username {
  font-size: 28rpx;
  font-weight: 600;
  color: #fff;
}
.comment-time {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.6);
}
.comment-text {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
  margin-bottom: 15rpx;
  word-wrap: break-word;
}
.comment-actions {
  display: flex;
  align-items: center;
}
.like-btn {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5rpx;
  transition: all 0.3s ease;
}
.like-btn:hover {
  color: #fff;
  transform: scale(1.1);
}

/* 评论输入区域 */
.comment-input-area {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 20rpx 30rpx;
  border-top: 1rpx solid rgba(255, 255, 255, 0.2);
  background-color: rgba(0, 0, 0, 0.5);
  position: relative;
  z-index: 9999;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
}
.comment-input {
  flex: 1;
  padding: 15rpx 25rpx;
  background-color: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50rpx;
  color: #fff;
  font-size: 26rpx;
  backdrop-filter: blur(10rpx);
  outline: none;
  pointer-events: auto;
  min-height: 60rpx;
}
.comment-input:focus {
  outline: 2rpx solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 0 10rpx rgba(255, 255, 255, 0.3);
}
.comment-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}
.send-btn {
  padding: 15rpx 30rpx;
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  border-radius: 50rpx;
  color: #fff;
  font-size: 26rpx;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10rpx);
  pointer-events: auto;
  min-height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.send-btn:hover:not(:disabled) {
  background-color: rgba(255, 255, 255, 0.5);
  transform: scale(1.05);
}
.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 滚动条细化样式 */
::-webkit-scrollbar {
  width: 8rpx;
}
::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}
::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4rpx;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* 响应式适配 */
@media screen and (max-width: 375px) {
  .episode-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 15rpx;
  }
  .control-icon {
    font-size: 45rpx;
  }
  .control-text {
    font-size: 22rpx;
  }
}
</style>